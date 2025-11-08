import { GoogleGenAI, GenerateContentResponse, Modality, Chat } from '@google/genai';
import { taskTools } from '../constants';
import { ChatMessage, MessagePart } from '../types';

// Correctly access Vite client-side environment variables.
const API_KEY = (import.meta as any).env?.VITE_API_KEY;

export const isGeminiConfigured = !!API_KEY;

const aiClient = isGeminiConfigured ? new GoogleGenAI({ apiKey: API_KEY! }) : null;

if (!isGeminiConfigured) {
    console.warn("Gemini API key is not configured. Please set VITE_API_KEY in your environment variables.");
}

export const ai = aiClient;

export const createChat = (systemInstruction: string): Chat | null => {
    if (!ai) return null;
    return ai.chats.create({ 
        model: 'gemini-flash-latest',
        config: { systemInstruction },
    });
};

export async function generateImage(prompt: string, aspectRatio: string): Promise<string> {
    if (!ai) throw new Error("Gemini API is not configured.");
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt,
        config: { numberOfImages: 1, outputMimeType: 'image/png', aspectRatio: aspectRatio as "1:1" | "16:9" | "9:16" }
    });
    return response.generatedImages[0].image.imageBytes;
}

export async function editImage(image: { data: string; mimeType: string }, prompt: string): Promise<{ data: string; mimeType: string }> {
    if (!ai) throw new Error("Gemini API is not configured.");
    const enhancedPrompt = `You are a professional photo editor. Apply the following edit to the image, ensuring a high-quality, photorealistic result: "${prompt}"`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [ { inlineData: { data: image.data, mimeType: image.mimeType } }, { text: enhancedPrompt } ] },
        config: { responseModalities: [Modality.IMAGE] },
    });

    const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    if (imagePart?.inlineData) {
        return { data: imagePart.inlineData.data, mimeType: imagePart.inlineData.mimeType as string };
    }
    const textPart = response.candidates?.[0]?.content?.parts.find(p => p.text);
    throw new Error(textPart?.text || "The AI did not return an image. Please try rephrasing your prompt.");
}

export async function findWorkersWithAi(searchTerm: string): Promise<{ skill: string; location: string } | null> {
    if (!ai) throw new Error("Gemini API is not configured.");
    const chat = ai.chats.create({ model: 'gemini-flash-latest', config: { tools: taskTools }});
    const result = await chat.sendMessage({ message: searchTerm });
    const fc = result.functionCalls?.[0];
    
    return (fc && fc.name === 'findWorkers') ? fc.args as { skill: string; location: string } : null;
}

export const processApiResponse = (response: GenerateContentResponse): ChatMessage => {
    const modelMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        timestamp: Date.now(),
        parts: [],
    };

    if (response.text) {
        modelMessage.parts.push({ type: 'text', content: response.text });
    }

    if (response.functionCalls && response.functionCalls.length > 0) {
        response.functionCalls.forEach(fc => {
            if (fc.name === 'showTasks') {
                modelMessage.parts.push({ type: 'tasks', content: { action: 'show' } });
            } else if (fc.name === 'addTask') {
                modelMessage.parts.push({ type: 'tasks', content: { action: 'add', ...fc.args } });
            } else if (fc.name === 'findWorkers') {
                 modelMessage.parts.push({ type: 'workers', content: fc.args });
            }
        });
    }
    
    // Add grounding metadata if present
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    if (groundingMetadata?.groundingChunks && groundingMetadata.groundingChunks.length > 0) {
        const textPart = modelMessage.parts.find(p => p.type === 'text');
        if (textPart) {
            textPart.groundingChunks = groundingMetadata.groundingChunks;
        } else {
             modelMessage.parts.push({ type: 'text', content: '', groundingChunks: groundingMetadata.groundingChunks });
        }
    }

    return modelMessage;
};