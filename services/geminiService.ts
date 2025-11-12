
import { GoogleGenAI } from "@google/genai";
import type { EmailFormData } from '../types';

// IMPORTANT: Do not expose your API key in client-side code in a real-world application.
// This is for demonstration purposes only.
// In a production environment, this call should be made from a secure backend server.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey });

export const generateEmail = async (data: EmailFormData): Promise<string> => {
    const { yourName, recipientName, productDescription, emailPurpose, toneStyle } = data;

    const prompt = `
        You are an expert in writing professional, effective cold emails.
        Your task is to generate a cold email based on the following details.

        **Instructions:**
        - The email must be concise, professional, and tailored to the recipient.
        - Create a compelling and short subject line that grabs attention.
        - Address the recipient personally. If a company name is provided, use it.
        - Clearly state the purpose of the email in the opening paragraph.
        - Explain the value proposition clearly in the body.
        - End with a clear, low-friction call to action (e.g., asking for a brief call).
        - The entire output must be only the email content, starting with "Subject:". Do not add any extra explanations, introductory text, or markdown formatting like backticks.
        - Sign off with the sender's name.

        **Email Details:**
        - **Sender's Name / Company:** ${yourName}
        - **Recipient's Name / Company:** ${recipientName}
        - **Product / Service Description:** ${productDescription}
        - **Purpose of Email:** ${emailPurpose}
        - **Desired Tone:** ${toneStyle}

        Generate the email now.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text.trim();
    } catch (error) {
        console.error("Error generating email with Gemini API:", error);
        throw new Error("Failed to generate email. The AI service may be temporarily unavailable.");
    }
};
