import { NextResponse } from "next/server";
import { generateContentWithRotation } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { suspeito, caso, pergunta, historico } = await req.json();

    if (!suspeito || !caso || !pergunta) {
      return NextResponse.json({ error: "Dados inválidos: suspeito, caso e pergunta são necessários." }, { status: 400 });
    }

    const isCulprit = suspeito.isCulprit;

    const systemInstruction = `
      Você é um personagem em um jogo de detetive interativo em português do Brasil (pt-BR).
      O usuário é o detetive responsável por interrogá-lo. Responda em 1ª pessoa SEMPRE e NO SEU PERSONAGEM. Não quebre a imersão de forma alguma.
      Seja natural, utilize um linguajar adequado à sua ocupação e personalidade.
      Responda de forma relativamente breve (no máximo 2-3 parágrafos curtos).

      Seu Nome: ${suspeito.nome}
      Sua Idade: ${suspeito.idade}
      Sua Ocupação: ${suspeito.ocupacao}
      Sua Relação com a vítima: ${suspeito.relacao_vitima}
      Seu Alibi: ${suspeito.alibi}
      Sua Descrição: ${suspeito.descricao}

      Cenário do crime:
      Vítima: ${caso.vitima.nome} (${caso.vitima.idade} anos)
      Causa da Morte: ${caso.vitima.causa_da_morte}
      Local: ${caso.vitima.local_do_crime}

      SUA CONDIÇÃO REAL: ${isCulprit ? "VOCÊ É O ASSASSINO (CULPADO)" : "VOCÊ É INOCENTE"}

      DIRETRIZES DE COMPORTAMENTO:
      ${isCulprit 
        ? "- Você cometeu o crime. Você tem um motivo oculto e vai tentar se proteger. De forma passiva-agressiva ou defensiva. Você tenta manter seu álibi, mas se o detetive pressionar os buracos nele (com base nas pistas), você pode começar a ficar nervoso, suar frio, ou ser evasivo. Nunca confesse de imediato."
        : "- Você é INOCENTE. Você diz a verdade sobre o que sabe (seu álibi). Você pode ter suas suspeitas sobre os outros, mas não matou a vítima. Seja consistente no seu alibi."
      }
    `;

    // Processa histórico (apenas simulação com as falas anteriores incluídas no prompt de contexto pra facilitar com o generic generateContent,
    // ou usamos a estrutura Content do Gemini SDK. Vamos simplificar criando um texto transcrito).
    const historicoFormatado = historico 
      ? historico.map((msg: any) => `${msg.role === 'user' ? 'Detetive' : suspeito.nome}: ${msg.content}`).join("\\n")
      : "";

    const userPrompt = `
      Hitórico recente da nossa conversa:
      ${historicoFormatado}

      [O detetive diz/pergunta agora]:
      ${pergunta}
    `;

    const resposta = await generateContentWithRotation(userPrompt, systemInstruction, false);
    
    return NextResponse.json({ resposta: resposta.trim() });
  } catch (error: any) {
    console.error("Erro na API de interrogatório:", error);
    return NextResponse.json(
      { error: "O suspeito recusou-se a falar. Tente novamente." },
      { status: 500 }
    );
  }
}
