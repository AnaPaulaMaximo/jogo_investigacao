import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const match = envFile.match(/GEMINI_API_KEYS?=(.+)/);
if (!match) {
    console.error("GEMINI_API_KEYS não encontrada no .env.local. Verifique se o nome da chave está certo.");
    process.exit(1);
}
const key = match[1].split(',')[0].trim();
console.log("Key usada tem tamanho:", key.length);

const genAI = new GoogleGenerativeAI(key);

async function run() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      safetySettings: [
        { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      ]
    });

    console.log("Testando requisição ao Gemini API...");
    const result = await model.generateContent("Crie um caso de roteiro de investigação criminal. Responda com um JSON genérico: {\\\"ok\\\": true}");
    console.log("===================================");
    console.log("SUCESSO ABSOLUTO:", result.response.text());
  } catch(e) {
    console.error("=============== ERROR DETECTED ===============");
    console.error(e.message || e);
    console.error(e);
  }
}
run();
