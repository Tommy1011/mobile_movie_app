import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
// In a real app, use an environment variable. For this session, we use the provided key.
const API_KEY = "AIzaSyCzN-AVkBP2jy9fBU-evAuDQIEIwiHUB-A";
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: number;
}

export const generateAIResponse = async (userMessage: string, context?: string): Promise<string> => {
    try {
        const prompt = `
        You are Miwa AI, a witty and knowledgeable movie assistant. 
        Your goal is to help users find movies, answer trivia, and discuss cinema.
        Keep your responses concise, engaging, and fun. Use emojis occasionally.
        
        User Context: ${context || "None"}
        
        User: ${userMessage}
        AI:
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return text;
    } catch (error) {
        console.error("Error generating AI response:", error);
        return "I'm having trouble connecting to the movie mainframe right now. 🤖 Try again later!";
    }
};

export const getMovieRecommendations = async (preferences: string): Promise<any[]> => {
    try {
        const prompt = `
        Recommend 5 movies based on these preferences: "${preferences}".
        Return ONLY a JSON array of objects with 'title', 'year', and 'reason'.
        Example: [{"title": "Inception", "year": "2010", "reason": "Mind-bending sci-fi"}]
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonString);
    } catch (error) {
        console.error("Error getting recommendations:", error);
        return [];
    }
};

// Alias for chat screen compatibility
export const sendMessageToAI = generateAIResponse;
