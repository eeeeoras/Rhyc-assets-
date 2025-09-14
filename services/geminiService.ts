import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/png;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No se generaron imágenes.");
    }
  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Error en la API de Gemini: ${error.message}`);
    }
    throw new Error("Ocurrió un error desconocido al generar la imagen.");
  }
};


export const evolveImage = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    const base64ImageData = base64Image.split(',')[1];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: 'image/png',
            },
          },
          {
            text: `Evoluciona esta imagen base para que coincida con la siguiente descripción detallada. Mantén la forma general y el estilo, pero actualiza sus características según el JSON: ${prompt}`,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }

    throw new Error("La API no devolvió una imagen evolucionada.");

  } catch (error) {
    console.error("Error evolving image with Gemini:", error);
     if (error instanceof Error) {
        throw new Error(`Error en la API de Gemini (evolve): ${error.message}`);
    }
    throw new Error("Ocurrió un error desconocido al evolucionar la imagen.");
  }
};
