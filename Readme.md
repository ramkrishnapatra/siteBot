# 🤖 AI Document Chatbot (RAG) using Gemini, Pinecone & Node.js

A Retrieval-Augmented Generation (RAG) based AI chatbot that allows users to ask questions from uploaded documents. The system uses **Google Gemini embeddings**, **Pinecone Vector Database**, and **Gemini Flash models** to retrieve relevant information and generate accurate answers based only on the provided document context.

---

## 🚀 Features

- 📄 **PDF Document Processing**
  - Load PDF documents using LangChain PDF Loader
  - Automatically extract text from documents

- ✂️ **Smart Text Chunking**
  - Splits large documents into smaller chunks
  - Uses Recursive Character Text Splitter for better retrieval

- 🧠 **AI-Powered Embeddings**
  - Converts document chunks into vector embeddings
  - Powered by Google's `gemini-embedding-001`

- 🔍 **Semantic Search**
  - Stores embeddings in Pinecone Vector Database
  - Retrieves the most relevant document sections based on user queries

- 💬 **Context-Aware AI Responses**
  - Uses Gemini Flash models to generate answers
  - Answers are generated only from retrieved document context

- 🔄 **Query Rewriting**
  - Converts follow-up questions into standalone queries
  - Improves search accuracy

- ⚡ **Backend API**
  - Built with Express.js
  - Ready to connect with React frontend

---

# 🏗️ Architecture


```
                User Question
                     |
                     |
                     v
              Query Rewriting
             (Gemini Flash)
                     |
                     |
                     v
          Text Embedding Generation
          (Gemini Embedding Model)
                     |
                     |
                     v
              Pinecone Search
             (Vector Database)
                     |
                     |
                     v
          Relevant Document Context
                     |
                     |
                     v
              Gemini Flash
          (Answer Generation)
                     |
                     |
                     v
                  Response
```

---

# 🛠️ Tech Stack

## Backend

- Node.js
- Express.js
- JavaScript (ES Modules)

## AI / Machine Learning

- Google Gemini API
- Gemini Flash Models
- Gemini Embedding Model

## Vector Database

- Pinecone

## Document Processing

- LangChain
- PDF Loader
- Recursive Character Text Splitter

---

# 📦 Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/ai-document-chatbot.git
```

Go inside project:

```bash
cd ai-document-chatbot
```

---

## 2. Install Dependencies

```bash
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000

GEMINI_API_KEY=your_google_gemini_api_key

PINECONE_API_KEY=your_pinecone_api_key

PINECONE_INDEX_NAME=your_pinecone_index_name
```

---

# 📚 Create Pinecone Index

Create a Pinecone index with:

```
Dimension: 768

Metric: cosine
```

The dimension must match:

```
gemini-embedding-001
outputDimensionality: 768
```

---

# 📄 Training Document

Place your PDF file:

```
Backend/
 |
 |-- Dsa.pdf
 |
 |-- trainingModel.js
```

Run:

```bash
node trainingModel.js
```

The process will:

1. Load PDF
2. Split document into chunks
3. Generate embeddings
4. Store vectors in Pinecone

---

# ▶️ Run Backend Server

Start server:

```bash
npm run dev
```

or

```bash
node server.js
```

Server:

```
http://localhost:5000
```

---

# 🔌 API Documentation

## Chat Endpoint

### POST

```
/api/v1/chat
```

### Request

```json
{
    "question":"What is Virtual DOM?"
}
```

### Response

```json
{
    "success":true,
    "answer":"Virtual DOM is a lightweight representation of the real DOM..."
}
```

---

# 📂 Project Structure

```
Backend
│
├── server.js
├── index.js
├── trainingModel.js
├── Dsa.pdf
├── package.json
│
├── .env
│
└── node_modules
```

---

# 🧩 How RAG Works

### 1. Document Loading

PDF content is extracted:

```
PDF → Text
```

---

### 2. Chunking

Large text is divided:

```
Document
   |
   ↓
Chunk 1
Chunk 2
Chunk 3
...
```

---

### 3. Embedding

Each chunk becomes a vector:

```
Text
 |
 ↓
[0.023,0.456,0.891.....]
```

---

### 4. Vector Storage

Vectors are stored in Pinecone:

```
Vector Database
        |
        ↓
Similarity Search
```

---

### 5. Answer Generation

Gemini receives:

```
User Question
+
Relevant Document Context
```

and generates the final answer.

---

# 🔮 Future Improvements

- ✅ React frontend integration
- ✅ User authentication
- ✅ Multiple PDF upload support
- ✅ Chat history storage
- ✅ Streaming responses
- ✅ MongoDB conversation storage
- ✅ Support for DOCX and TXT files

---

# 👨‍💻 Author

**Ramkrishna Patra**

Computer Science Student | MERN Stack Developer | GenAI Developer

---

⭐ If you find this project useful, consider giving it a star!