import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Translates and enhances a user prompt for Middle Eastern-style pixel art.
 * @param prompt - The user's input prompt.
 * @returns A promise that resolves to the enhanced prompt in Arabic.
 */
export const translateAndEnhancePrompt = async (prompt: string): Promise<string> => {
  const systemInstruction = `You are an AI assistant for a pixel art generator.
The user will provide a prompt in any language. Your task is to do the following:
1. Translate the user's prompt into Arabic.
2. Enhance the translated prompt with rich, descriptive details that fit a Middle Eastern, Arabian, or desert-themed aesthetic.
3. Add keywords that are effective for generating pixel art, such as 'pixel art', '8-bit', '16-bit', 'detailed pixel art', 'intricate'.
4. Ensure the final output is ONLY the enhanced Arabic prompt, with no other text, greetings, or explanations.
Example user prompt: "a castle in the clouds"
Example output: "فن بكسل مفصل لقصر مهيب يطفو بين السحب الغامضة فوق واحة صحراوية، على الطراز العربي، 8 بت"`;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
      topP: 1,
      topK: 32,
    },
  });

  const translatedText = response.text?.trim();

  if (!translatedText) {
      console.error("Translation failed. Full response:", response);
      const blockReason = response.promptFeedback?.blockReason;
      if (blockReason) {
          throw new Error(`Prompt was blocked by safety settings: ${blockReason}. Please revise your prompt.`);
      }
      const finishReason = response.candidates?.[0]?.finishReason;
      if (finishReason && finishReason !== 'STOP') {
          throw new Error(`Text generation failed. Reason: ${finishReason}.`);
      }
      throw new Error("Translation failed: The model returned an empty response. This could be due to a content policy violation or an internal error.");
  }

  return translatedText;
};

/**
 * Generates pixel art using the Imagen model.
 * @param enhancedPrompt - The enhanced, Arabic prompt for the image.
 * @returns A promise that resolves to the base64-encoded image bytes.
 */
export const generatePixelArt = async (enhancedPrompt: string): Promise<string> => {
    const finalPrompt = `${enhancedPrompt}, middle eastern style anthem`;

    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: finalPrompt,
        config: { numberOfImages: 1, outputMimeType: 'image/jpeg' },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error('Image generation failed, no images were returned.');
    }

    return response.generatedImages[0].image.imageBytes;
};