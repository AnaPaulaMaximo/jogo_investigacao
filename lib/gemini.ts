import { GoogleGenerativeAI, GenerationConfig, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// Lê as chaves da variável de ambiente (separadas por vírgula)
const rawKeys = process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "";
const API_KEYS = rawKeys.split(",").map(k => k.trim()).filter(Boolean);

let currentKeyIndex = 0;

function getCurrentKey() {
  if (API_KEYS.length === 0) {
    throw new Error("Nenhuma chave de API do Gemini configurada. Defina GEMINI_API_KEYS (separadas por vírgula).");
  }
  return API_KEYS[currentKeyIndex];
}

function rotateKey() {
  currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
  console.log(`[Gemini API] Rotacionando para a chave (índice ${currentKeyIndex})`);
}

export async function generateContentWithRotation(
  prompt: string,
  systemInstruction?: string,
  requireJson: boolean = false
): Promise<string> {
  let attempts = 0;
  const maxAttempts = API_KEYS.length || 1; // caso não haja, falhará rápido

  while (attempts < maxAttempts) {
    const key = getCurrentKey();
    const genAI = new GoogleGenerativeAI(key);
    
    // O modelo gemini-2.5-flash possui cotas gratuitas muito mais generosas (15 requisições por minuto contra 2 do Pro) e funciona bem para a lógica
    const modelOptions: any = { 
      model: "gemini-2.5-flash",
      safetySettings: [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
          threshold: HarmBlockThreshold.BLOCK_NONE,
        },
      ],
    };

    if (systemInstruction) {
        modelOptions.systemInstruction = systemInstruction;
    }

    if (requireJson) {
      modelOptions.generationConfig = {
        responseMimeType: "application/json",
      } as GenerationConfig;
    }

    const model = genAI.getGenerativeModel(modelOptions);

    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error: any) {
      console.error(`[Gemini API] Erro usando a chave no índice ${currentKeyIndex}:`, error.message || error);
      
      const errorMessage = (error.message || "").toLowerCase();
      const isRateLimit = errorMessage.includes("429") || errorMessage.includes("rate limit") || errorMessage.includes("too many requests");
      const isQuotaExhausted = errorMessage.includes("quota") || errorMessage.includes("exhausted");
      
      if (isRateLimit || isQuotaExhausted) {
        if (API_KEYS.length > 1) {
            rotateKey();
            attempts++;
            continue;
        } else {
            throw new Error("Limite de quota atingido. Sem mais chaves disponíveis para rotação.");
        }
      } else {
        // Outros erros não são corrigidos trocando a chave
        throw error;
      }
    }
  }

  throw new Error("Todas as chaves da API do Gemini falharam por rate limit ou quota excedida.");
}
