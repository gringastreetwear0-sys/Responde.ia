import { GoogleGenAI } from "@google/genai";
import { GenerationRequest, ResponseTone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCustomerResponse = async (request: GenerationRequest): Promise<string> => {
  try {
    let toneInstruction = "";
    
    switch (request.tone) {
      case ResponseTone.SHORT:
        toneInstruction = "Gere uma resposta curta, direta e objetiva. Vá direto ao ponto, mantendo a educação, mas sem floreios desnecessários.";
        break;
      case ResponseTone.NORMAL:
        toneInstruction = "Gere uma resposta de tamanho padrão, equilibrando empatia e clareza. Use uma linguagem profissional e cordial.";
        break;
      case ResponseTone.DETAILED:
        toneInstruction = "Gere uma resposta detalhada e explicativa. Use um tom altamente empático, explique passo a passo a resolução e garanta que o cliente se sinta totalmente acolhido e compreendido.";
        break;
    }

    const prompt = `
      Você é um especialista em Customer Success e Suporte ao Cliente da loja **Futgrife Brasil**. 
      Sua tarefa é escrever uma resposta formal e profissional para um cliente.
      
      Abaixo estão as informações do caso:
      
      1. POLÍTICAS DA LOJA E REGRAS DE NEGÓCIO (Consulte sempre):
      "${request.storePolicies || "Nenhuma política específica fornecida. Siga o bom senso comercial padrão para uma loja de artigos esportivos e camisas de time chamada Futgrife Brasil."}"

      2. RECLAMAÇÃO ORIGINAL DO CLIENTE (O que ele disse):
      "${request.customerComplaint}"
      
      3. CONTEXTO INTERNO E RESOLUÇÃO (Nossa versão e o que será feito):
      "${request.internalNotes}"
      
      INSTRUÇÕES DE EXECUÇÃO:
      - ${toneInstruction}
      - O idioma deve ser Português do Brasil (PT-BR).
      - Identifique-se implicitamente como parte da equipe Futgrife Brasil quando apropriado (ex: "Aqui na Futgrife prezamos por...").
      - Mantenha a gramática impecável.
      - **CRÍTICO**: Verifique se a resolução proposta e a linguagem estão alinhadas com as 'POLÍTICAS DA LOJA' fornecidas. Se houver conflito, priorize a política da loja de forma diplomática.
      - Não invente fatos que não estejam no contexto interno, apenas os formalize.
      - Se o contexto interno mencionar uma solução, deixe claro para o cliente como isso será feito.
      
      Gere apenas o corpo da mensagem de resposta.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Não foi possível gerar a resposta. Tente novamente.";

  } catch (error) {
    console.error("Erro ao gerar resposta:", error);
    throw new Error("Falha na comunicação com a IA.");
  }
};