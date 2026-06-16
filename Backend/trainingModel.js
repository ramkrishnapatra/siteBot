import * as dotenv from 'dotenv';
dotenv.config();
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Pinecone } from '@pinecone-database/pinecone';


async function Training() {

    //PDF loading
  const PDF_PATH = "./devNotes.pdf";

  const pdfLoader = new PDFLoader(PDF_PATH);

  const rawDocs = await pdfLoader.load();
  console.log("PDF loaded");

  //rawDocs chunking
const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
const chunkedDocs = await textSplitter.splitDocuments(rawDocs);
console.log("Chunking Completed");
console.log(chunkedDocs.length);

// Initialize Gemini embedding model

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
    model: "gemini-embedding-001"
});

console.log("Embedding model configured");




// Create embeddings for PDF chunks

const vectors = [];

for (let i = 0; i < chunkedDocs.length; i++) {

    const text = chunkedDocs[i].pageContent;

    let result;

    while (true) {
        try {
            result = await model.embedContent({
                content: {
                    parts: [
                        {
                            text: text
                        }
                    ]
                },
                outputDimensionality: 768
            });

            break;

        } catch (error) {

            if (error.status === 503 || error.status === 429) {
                console.log(
                    `Retrying chunk ${i + 1} after 60 seconds...`
                );

                await new Promise(resolve =>
                    setTimeout(resolve, 60000)
                );

            } else {
                throw error;
            }
        }
    }


    vectors.push({
        id: `chunk-${i}`,
        values: result.embedding.values,
        metadata: {
            text
        }
    });


    console.log(`Embedded chunk ${i + 1}/${chunkedDocs.length}`);
}


console.log(
    "Vector dimension:",
    vectors[0].values.length
);

  //initializing pinecone client

const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY, 
  });
const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);
 console.log("Pinecone configured")


const batchSize = 100;

for (let i = 0; i < vectors.length; i += batchSize) {

    const batch = vectors.slice(i, i + batchSize);

    await pineconeIndex.upsert(batch);

    console.log(
        `Uploaded ${Math.min(i + batchSize, vectors.length)}/${vectors.length}`
    );
}

console.log("Data stored successfully");


}
Training();



