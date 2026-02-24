import express from 'express';
import { GoogleGenerativeAI } from "@google/generative-ai";
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Inisialisasi model di luar route agar tidak dibuat ulang setiap request
const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash-lite",
    systemInstruction: "Anda adalah FinTrack AI, asisten keuangan pribadi yang handal. Bantu pengguna mengelola pengeluaran mereka."
});

app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // Validasi input
        if (!message || message.trim() === '') {
            return res.status(400).json({ error: "Pesan tidak boleh kosong." });
        }

        const result = await model.generateContent(message);
        // Tidak perlu await pada result.response karena bukan Promise
        const response = result.response;

        res.json({ reply: response.text() });
    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ error: "Gagal memproses pesan." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server FinTrack AI berjalan di http://localhost:${PORT}`);
});