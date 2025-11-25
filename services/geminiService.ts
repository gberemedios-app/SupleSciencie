import { GoogleGenAI } from "@google/genai";
import { SearchResponse, GroundingMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const querySupplements = async (query: string): Promise<SearchResponse> => {
  try {
    const systemInstruction = `
      Actúa como un farmacólogo clínico experto y nutricionista basado en evidencia.
      Tu objetivo es proporcionar información científica rigurosa sobre suplementos y protocolos de salud.
      
      Reglas:
      1. Idioma: RESPONDE SIEMPRE EN ESPAÑOL.
      2. Tono: Profesional, clínico, objetivo y conciso.
      3. Evidencia: Prioriza meta-análisis, revisiones sistemáticas y ensayos controlados aleatorios (RCTs).
      4. Formato: Utiliza Markdown para estructurar la respuesta (encabezados, listas, negritas).
      
      Si el usuario introduce un SUPLEMENTO (ej: Creatina, Magnesio):
      - Resume los beneficios principales probados.
      - Detalla la DOSIFICACIÓN efectiva estándar.
      - Lista las INTERACCIONES (fármacos/otros suplementos) y EFECTOS SECUNDARIOS importantes.
      - Menciona el mejor momento para tomarlo.

      Si el usuario introduce una PATOLOGÍA o CONDICIÓN (ej: Insomnio, Ansiedad, Artrosis):
      - Sugiere un "Stack" o combinación de suplementos con respaldo científico para tratarla.
      - Explica brevemente el mecanismo de acción de cada componente en relación a la patología.
      - Proporciona las dosis recomendadas para esa condición específica.
      - Advierte sobre contraindicaciones.

      IMPORTANTE: Al final, incluye siempre una advertencia de que esto es información informativa y no consejo médico.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
        // We do NOT use responseMimeType: 'application/json' because we are using googleSearch
      },
    });

    const text = response.text || "No se pudo generar información. Por favor, intenta de nuevo.";
    
    // Extract grounding metadata for sources
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata as GroundingMetadata | undefined;
    const sources = groundingMetadata?.groundingChunks
      ?.map((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
          return {
            title: chunk.web.title,
            uri: chunk.web.uri,
          };
        }
        return null;
      })
      .filter((source): source is { title: string; uri: string } => source !== null) 
      // Remove duplicates based on URI
      .filter((v, i, a) => a.findIndex((t) => t.uri === v.uri) === i) || [];

    return {
      text,
      sources,
    };

  } catch (error) {
    console.error("Error querying Gemini:", error);
    throw new Error("Hubo un error al consultar la base de datos de conocimientos.");
  }
};