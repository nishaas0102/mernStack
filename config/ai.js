 const openAI = require("openai");
const {GoogleGenAI} = require("@google/genai");
const openRouter = new openAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY
})
const gemini = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})

// const openai= new openAI({
//     apiKey: process.env.OPENAI_API_KEY
// })


module.exports = {openRouter, gemini};
