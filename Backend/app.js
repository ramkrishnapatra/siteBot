import express from 'express'
import chatting from './index.js'
import cors from 'cors'

const app = express()

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cors({
    origin: '*', // For development, this allows everything. 
    credentials: true
}))





app.post("/api/v1/chat", async (req,res)=>{

    try {

        const {question} = req.body;

        if(!question){
            return res.status(400).json({
                message:"Question is required"
            });
        }


        const answer = await chatting(question);


        res.status(200).json({
            success:true,
            answer
        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

});
const PORT = 3000; // or process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`⚙️ Server is running on http://localhost:${PORT}`);
});