import'dotenv/config';
import express from 'express';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const ai = new GoogleGenAI({apiKey : process.env.GEMINI_API_KEY});

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

const PORT = 3000;
app.listen(PORT,()=> console.log(`servers is ready on http://localhost:${PORT}`));

app.post('/generate-text',async (req, res)=>{
    const {prompt} = req.body;
    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt
        })
        res.status(200).json({result : response.text});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message})
    }
})

//GENERATE IMGAE
app.post('/generate-from-image', upload.single("image"),async (req, res) => {
    const {prompt} = req.body;
    const base64Image = req.file.buffer.toString("base64");
    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt, type: "text"},
                {inlineData: {data: base64Image, mimeType: req.file.mimetype}}
            ]
        })
        res.status(200).json({result : response.text});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message})
    }
})

//GENERATE DOCUMENT
app.post('/generate-from-document', upload.single("document"),async (req, res) => {
    const {prompt} = req.body;
    const base64Document = req.file.buffer.toString("base64");
    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt ?? "Tolong buatkan ringkasan document berikut", type: "text"},
                {inlineData: {data: base64Document, mimeType: req.file.mimetype}}
            ]
        })
        res.status(200).json({result : response.text});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message})
    }
})

//GENERATE AUDIO
app.post('/generate-from-audio', upload.single("audio"),async (req, res) => {
    const {prompt} = req.body;
    const base64Document = req.file.buffer.toString("base64");
    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {text: prompt ?? "Tolong buatkan transkrip dari rekaman berikut", type: "text"},
                {inlineData: {data: base64Document, mimeType: req.file.mimetype}}
            ]
        })
        res.status(200).json({result : response.text});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message})
    }
})