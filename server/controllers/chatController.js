const { GoogleGenerativeAI } = require('@google/generative-ai');
const Chat = require('../models/Chat');

exports.processChat = async (req, res) => {
    try {
        const { message } = req.body;
        const userId = req.user ? req.user._id : null; 
        
        // Provide a fallback if API key is not set
        if (!process.env.GEMINI_API_KEY) {
            return res.json({
                success: true,
                reply: "Hello! I am the LoanConnect Assistant. Please note that my AI brain is currently disconnected (missing API key), but I can still tell you that your CIBIL score is very important, and you can apply for a loan using our Eligibility Engine!"
            });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `You are the official AI Assistant for "LoanConnect", India's #1 premier MERN stack loan aggregator platform.
Context about LoanConnect:
- LoanConnect compares loan eligibility across 9 major Indian banks: SBI, HDFC, ICICI, Axis, Kotak, IDFC First, IndusInd, PNB, and Bank of Baroda.
- To check eligibility, users must provide their CIBIL score, age, employment type (Salaried/Self-employed), and monthly income.
- Users can apply for loans directly through our Dashboard after checking eligibility.
- Answer user questions dynamically based on these platform features. Be concise, helpful, and professional. 

User message: ${message}`;

        const result = await model.generateContent(prompt);
        const aiResponse = result.response.text();

        // Save to DB if logged in
        if (userId) {
            let chat = await Chat.findOne({ userId });
            if (!chat) {
                chat = new Chat({ userId, messages: [] });
            }
            chat.messages.push({ role: 'user', content: message });
            chat.messages.push({ role: 'ai', content: aiResponse });
            await chat.save();
        }

        res.json({ success: true, reply: aiResponse });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, reply: "Sorry, I am having trouble connecting to my AI services right now." });
    }
};
