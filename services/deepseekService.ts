import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

interface StreamCallbacks {
  onChunk: (content: string) => void;
  onComplete: () => void;
  onError: (error: Error) => void;
}

// FIX: Updated signature to remove apiKey and use @google/genai SDK
export const streamCompletion = async (
  messages: Message[],
  systemPrompt: string,
  callbacks: StreamCallbacks
) => {
  try {
    // FIX: Use process.env.API_KEY as per strict guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // FIX: Convert messages to Gemini history format
    const historyMessages = messages.slice(0, -1);
    const newMessage = messages[messages.length - 1];

    const history = historyMessages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // FIX: Use ai.chats.create for conversation history
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemPrompt,
      },
      history: history,
    });

    // FIX: Use sendMessageStream for streaming response
    const result = await chat.sendMessageStream({
      message: newMessage.content
    });

    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        callbacks.onChunk(c.text);
      }
    }

    callbacks.onComplete();

  } catch (error) {
    console.error('Gemini API Error:', error);
    callbacks.onError(error instanceof Error ? error : new Error('Unknown error'));
  }
};