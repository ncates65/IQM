require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // For v1beta, it might need to use the model manager if available, 
    // but simpler is to try to get a model and catch if it fails, or use the 'listModels' if exposed.
    // The SDK doesn't always expose a direct 'listModels' on the client instance in all versions.
    // Actually, for @google/generative-ai, it is usually just trying a standard model.

    // Let's try to just hit the API to list models if I can, but the SDK doesn't make it super obvious 
    // without digging into the response.

    // Instead, I'll try to use a specific model first that is known to work: gemini-1.5-flash
    console.log("Checking if we can initialize gemini-1.5-flash...");
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello?");
        console.log("gemini-1.5-flash works! Response:", result.response.text());
    } catch (e) {
        console.error("gemini-1.5-flash failed:", e.message);
    }
}

listModels();
