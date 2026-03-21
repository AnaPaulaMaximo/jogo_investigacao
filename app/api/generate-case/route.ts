import { NextResponse } from "next/server";
import { generateContentWithRotation } from "@/lib/gemini";
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
  try {
    const prompt = `
      Crie um caso de roteiro de investigação criminal imersivo e criativo para um jogo de detetive.
      
      IDIOMA OBRIGATÓRIO: Português do Brasil (pt-BR).

      REQUISITOS ESTRUTURAIS EXIGIDOS NO JSON (SEM MARKDOWN):
      {
        "titulo": "Nome do caso",
        "dificuldade": "Normal",
        "vitima": {
          "nome": "...",
          "idade": 0,
          "descricao": "...",
          "causa_da_morte": "...",
          "local_do_crime": "...",
          "historia_background": "Um breve parágrafo (3 ou 4 frases) narrando como a vítima foi encontrada, o estado do corpo, ferimentos aparentes e o contexto do local do crime para o início da investigação."
        },
        "suspeitos": [
            {
                "nome": "...",
                "idade": 0,
                "descricao": "Aparência e personalidade",
                "ocupacao": "...",
                "relacao_vitima": "...",
                "motivo": "...",
                "alibi": "...",
                "isCulprit": boolean (apenas 1 suspeito DEVE ser true, e de 3 a 5 no total)
            }
        ],
        "pistas": [
            {
                "titulo": "...",
                "descricao": "Descrição física e o que a pista implica",
                "tipo": "document" | "photo" | "note" | "object",
                "conteudo_visual": "Um pequeno texto para imitar o que estaria escrito na nota ou documento"
            }
        ]
      }

      Crie algo elaborado onde o culpado seja dedutível com base nas pistas (com algumas pistas falsas) e na quebra do álibi do suspeito correto. Produza apenas um objeto JSON válido como resposta.
    `;

    const systemInstruction = "Você é um mestre criador de mundos e contos de mistério e investigação nos moldes de Agatha Christie e Arthur Conan Doyle. Sempre responda em pt-BR.";

    const jsonString = await generateContentWithRotation(prompt, systemInstruction, true);
    
    // Tratamento robusto para extrair apenas o objeto JSON no meio do texto, ignorando avisos e crases
    let cleanedString = jsonString;
    const startIndex = jsonString.indexOf('{');
    const endIndex = jsonString.lastIndexOf('}');
    
    if (startIndex !== -1 && endIndex !== -1) {
      cleanedString = jsonString.substring(startIndex, endIndex + 1);
    }

    const caseData = JSON.parse(cleanedString);

    // Injetar UUIDs para garantir unicidade no front-end
    if (caseData.suspeitos) {
      caseData.suspeitos = caseData.suspeitos.map((s: any) => ({ ...s, id: uuidv4() }));
    }
    if (caseData.pistas) {
      caseData.pistas = caseData.pistas.map((p: any) => ({ ...p, id: uuidv4() }));
    }

    return NextResponse.json(caseData);
  } catch (error: any) {
    console.error("=============== ERRO NA API (GENERATE CASE) ===============");
    console.error(error);
    console.error("===========================================================");
    return NextResponse.json(
      { error: "Falha ao gerar o caso. Tente novamente mais tarde.", details: error.message || String(error) },
      { status: 500 }
    );
  }
}
