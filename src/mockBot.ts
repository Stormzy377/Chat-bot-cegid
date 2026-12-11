export type BotReply = {
  text: string;
  options?: string[];
  showEmail?: boolean;
};

export const WELCOME_OPTIONS = [
  "Informações",
  "Perguntas frequentes",
  "Contactar suporte",
];

function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function getBotReply(input: string): BotReply {
  const text = normalize(input);

  if (["ola", "oi", "bom dia", "boa tarde"].includes(text)) {
    return { text: "Olá! Como posso ajudar?", options: WELCOME_OPTIONS };
  }

  if (text.includes("informac")) {
    return {
      text: "Somos uma empresa fictícia criada para aprender a construir chatbots.",
      options: WELCOME_OPTIONS,
    };
  }

  if (text.includes("perguntas") || text.includes("faq")) {
    return {
      text: "Estas são as dúvidas mais comuns. Sobre qual queres saber?",
      options: ["Horário", "Preços"],
    };
  }

  if (text.includes("horario")) {
    return {
      text: "Atendemos de segunda a sexta, das 9h às 18h.",
      options: WELCOME_OPTIONS,
    };
  }

  if (text.includes("preco")) {
    return {
      text: "Os preços dependem do serviço. Fala com o suporte para pedir um orçamento.",
      options: ["Contactar suporte"],
    };
  }

  if (text.includes("suporte") || text.includes("contactar")) {
    return {
      text: "Podes falar com a nossa equipa por e-mail:\n\nsuporte@empresa.com",
      showEmail: true,
    };
  }

  return {
    text: "Não consigo responder a esta questão.\n\nPara questões deste género, entre em contacto com o suporte através do e-mail:\n\nsuporte@empresa.com",
    showEmail: true,
  };
}
