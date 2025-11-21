import { GoogleGenAI, Type } from "@google/genai";
import { IdentityType, MathProblem, ProblemType, ValidationResult } from "../types";

// Initialize the Gemini API client
// NOTE: In a real production app, API calls should go through a backend to hide the key.
// For this demo, we use the process.env.API_KEY as requested.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_ID = "gemini-2.5-flash";

export const generateMathProblem = async (
  selectedIdentity: IdentityType
): Promise<MathProblem> => {
  const prompt = `
    Genera un problema algebraico de "Identidades Notables" (Productos Notables).
    
    Tipo de identidad solicitada: ${selectedIdentity === IdentityType.MIXED ? "Cualquiera de: Cuadrado de una suma, Cuadrado de una resta, Suma por diferencia" : selectedIdentity}
    
    Elige aleatoriamente entre pedirle al usuario que "EXPAND" (Desarrollar) o "FACTOR" (Factorizar/Simplificar).
    Dificultad: Puede variar entre variables simples (x, y) a coeficientes pequeños (2x, 3y).
    
    Devuelve la respuesta SOLO en formato JSON con el siguiente esquema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            expression: {
              type: Type.STRING,
              description: "La expresión matemática que el usuario debe resolver. Ej: '(x + 3)^2' o 'x^2 - 9'. Usa ^ para exponentes.",
            },
            type: {
              type: Type.STRING,
              enum: [ProblemType.EXPAND, ProblemType.FACTOR],
              description: "El tipo de ejercicio.",
            },
            identityType: {
              type: Type.STRING,
              enum: [IdentityType.SQUARE_SUM, IdentityType.SQUARE_DIFF, IdentityType.DIFF_SQUARES],
              description: "El tipo de identidad notable usada.",
            },
            difficulty: {
              type: Type.STRING,
              enum: ["Fácil", "Medio", "Difícil"],
            },
            hint: {
              type: Type.STRING,
              description: "Una pista breve en español para ayudar al estudiante si se atasca.",
            },
          },
          required: ["expression", "type", "identityType", "difficulty", "hint"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as MathProblem;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Error generating problem:", error);
    // Fallback problem if API fails
    return {
      expression: "(x + 1)^2",
      type: ProblemType.EXPAND,
      identityType: IdentityType.SQUARE_SUM,
      difficulty: "Fácil",
      hint: "Recuerda la fórmula: El primero al cuadrado más dos veces el primero por el segundo...",
    };
  }
};

export const validateAnswer = async (
  problem: MathProblem,
  userAnswer: string
): Promise<ValidationResult> => {
  const prompt = `
    Actúa como un profesor de matemáticas experto.
    
    Problema original: "${problem.expression}"
    Tipo de tarea: ${problem.type === ProblemType.EXPAND ? "Desarrollar (Expandir)" : "Factorizar (Simplificar)"}
    Respuesta del alumno: "${userAnswer}"
    
    Verifica si la respuesta del alumno es algebraicamente equivalente a la solución correcta y si está simplificada correctamente según la tarea.
    Sé flexible con el formato (espacios, uso de ^ para potencias).
    Si es incorrecto, explica por qué brevemente en español y da la respuesta correcta.
    
    Devuelve JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: {
              type: Type.BOOLEAN,
            },
            feedback: {
              type: Type.STRING,
              description: "Explicación breve y alentadora en español.",
            },
            correctedAnswer: {
              type: Type.STRING,
              description: "La solución matemática correcta (formateada como texto simple).",
            },
          },
          required: ["isCorrect", "feedback"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as ValidationResult;
    }
    throw new Error("No validation response");
  } catch (error) {
    console.error("Error validating answer:", error);
    return {
      isCorrect: false,
      feedback: "Hubo un error verificando tu respuesta. Por favor intenta de nuevo.",
    };
  }
};
