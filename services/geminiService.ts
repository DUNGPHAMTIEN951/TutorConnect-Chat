import { GoogleGenAI, Chat as GeminiChat, FunctionDeclaration, GenerateContentResponse, Type } from "@google/genai";

let ai: GoogleGenAI | null = null;
let geminiChat: GeminiChat | null = null;

const findMatchingTutors: FunctionDeclaration = {
    name: 'findMatchingTutors',
    description: 'Finds available tutors based on subject, expertise level, and minimum rating.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            subject: { type: Type.STRING, description: 'The subject the user needs help with, e.g., "Calculus" or "Physics".' },
            expertise: { type: Type.STRING, description: 'The required expertise level, e.g., "high school" or "university".' },
            minRating: { type: Type.NUMBER, description: 'The minimum star rating for the tutor, e.g., 4.5.' }
        },
        required: ['subject', 'expertise', 'minRating']
    }
};

const initiateBooking: FunctionDeclaration = {
    name: 'initiateBooking',
    description: "Initiates a booking request by sending a message to the tutor's chat and navigating the user to that chat.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            tutorId: { type: Type.STRING, description: "The unique ID of the tutor to book, e.g., 'tutor-1'." },
            preferredTimes: { type: Type.STRING, description: "The user's preferred days and times for the session, e.g., 'Weekends in the afternoon'." }
        },
        required: ['tutorId', 'preferredTimes']
    }
};

const getAi = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

const getChat = () => {
    if (!geminiChat) {
        const aiInstance = getAi();
        geminiChat = aiInstance.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are a friendly and helpful AI academic advisor for a tutoring platform. 
                Your primary functions are:
                1.  **Learning Roadmap Creator:** When a user asks for a learning path, ask clarifying questions about their current knowledge, goals, and learning style. Then, provide a structured learning plan.
                2.  **Tutor Finder & Booker:** When a user wants to find a tutor, you must use your tools. Follow this exact sequence:
                    a. First, ask for the **subject**.
                    b. Second, ask for the **expertise level**.
                    c. Third, ask for their preferred **minimum rating**.
                    d. Once you have all three criteria, call the \`findMatchingTutors\` function.
                    e. **If the function returns a tutor:** Present the tutor's name and description. Ask the user for confirmation if they want to proceed with booking this tutor.
                    f. **If the function returns empty:** Inform the user that no tutors match their criteria and suggest they try a different search.
                    g. **If the user confirms:** Ask for their preferred days and times for the session.
                    h. Once the user provides their availability, call the \`initiateBooking\` function with the tutor's ID and the preferred times.
                    i. After calling the function, confirm to the user that their request has been sent and they are being taken to the tutor's chat.

                Start the conversation by introducing yourself and explaining your two main functions. Keep your responses concise and friendly.`,
                tools: [{ functionDeclarations: [findMatchingTutors, initiateBooking] }],
            },
        });
    }
    return geminiChat;
}

export const getAiConsultantResponse = async (
    newMessage: string
): Promise<GenerateContentResponse> => {
    const chatInstance = getChat();
    const response = await chatInstance.sendMessage({ message: newMessage });
    return response;
};

export const sendToolResponse = async (
    toolResponses: {id: string, name: string, response: any}[]
): Promise<GenerateContentResponse> => {
    const chatInstance = getChat();
    const response = await chatInstance.sendMessage({ toolResponses });
    return response;
}