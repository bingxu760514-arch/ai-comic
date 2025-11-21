import { GoogleGenAI } from "@google/genai";

// Initialize API Client
// NOTE: We rely on process.env.API_KEY being available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Generates a single comic panel based on reference images and a prompt.
 */
export const generateComicPanel = async (
  img1Base64: string,
  img2Base64: string,
  panelPrompt: string
): Promise<string> => {
  try {
    // Clean base64 strings (remove data:image/jpeg;base64, prefix if present)
    const cleanImg1 = img1Base64.replace(/^data:image\/\w+;base64,/, "");
    const cleanImg2 = img2Base64.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanImg1
            }
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanImg2
            }
          },
          {
            text: `Generate a comic book panel image. 
            Here are two reference images for the characters. 
            Reference Image 1 is Character A. 
            Reference Image 2 is Character B.
            
            Scene Description: ${panelPrompt}
            
            Ensure the characters resemble the reference images in terms of hair, face shape, and clothing style if applicable, adapted to the comic style requested.
            Do not include speech bubbles with text unless specified, as text generation can be unreliable. Focus on visual storytelling.`
          }
        ]
      }
    });

    // Extract image from response
    // The model returns parts, we need to find the inlineData (image) part.
    if (response.candidates && response.candidates.length > 0) {
        const content = response.candidates[0].content;
        if (content && content.parts) {
            for (const part of content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
                }
            }
        }
    }

    throw new Error("No image generated in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};