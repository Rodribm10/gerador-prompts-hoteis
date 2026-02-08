export type Category = {
  id: string;
  title: string;
  prompt: string;
  tip: string;
  placeholder: string;
  helper?: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "perfil",
    title: "Perfil do Hotel",
    prompt: "Descreva o hotel em uma ou duas frases.",
    tip: "Inclua o estilo (boutique, resort, econômico) e a personalidade geral.",
    placeholder:
      "Ex.: Hotel boutique urbano com foco em design contemporâneo e atendimento personalizado.",
    helper: "Dê o contexto macro do hotel para guiar o restante das respostas."
  },
  {
    id: "localizacao",
    title: "Localização",
    prompt: "Onde o hotel está localizado e quais pontos são relevantes?",
    tip: "Mencione proximidade de atrações, acessos e diferenciais do entorno.",
    placeholder:
      "Ex.: Centro histórico, a 5 minutos da praça principal e perto de restaurantes premiados.",
    helper: "Detalhes do entorno ajudam a contextualizar a experiência do hóspede."
  },
  {
    id: "publico-alvo",
    title: "Público-alvo",
    prompt: "Quem é o hóspede ideal?",
    tip: "Descreva perfil demográfico e motivação de viagem.",
    placeholder:
      "Ex.: Casais de 30 a 45 anos buscando escapadas românticas de fim de semana.",
    helper: "Seja específico para ajustar o tom e os argumentos."
  },
  {
    id: "objetivo",
    title: "Objetivo da Comunicação",
    prompt: "Qual o principal objetivo desta peça?",
    tip: "Defina um objetivo claro: reservas, awareness, upgrade, etc.",
    placeholder: "Ex.: Aumentar reservas diretas para a baixa temporada.",
    helper: "Um objetivo único dá foco às mensagens."
  },
  {
    id: "tom-de-voz",
    title: "Tom de Voz",
    prompt: "Qual tom de voz deve ser usado?",
    tip: "Escolha 2 a 3 adjetivos que descrevam a comunicação.",
    placeholder: "Ex.: sofisticado, acolhedor e inspirador.",
    helper: "Consistência de tom gera reconhecimento de marca."
  },
  {
    id: "diferenciais",
    title: "Diferenciais",
    prompt: "Quais são os diferenciais do hotel?",
    tip: "Priorize até 3 atributos com impacto direto na escolha.",
    placeholder:
      "Ex.: Spa exclusivo, rooftop com vista 360º, menu assinado por chef local.",
    helper: "Foque no que ninguém mais oferece ou faz melhor."
  },
  {
    id: "servicos",
    title: "Serviços e Amenidades",
    prompt: "Liste os serviços e amenidades mais relevantes.",
    tip: "Agrupe por experiência (bem-estar, gastronomia, família).",
    placeholder:
      "Ex.: piscina aquecida, kids club, transfer aeroporto, café da manhã artesanal.",
    helper: "Inclua o que realmente gera valor percebido."
  },
  {
    id: "experiencia",
    title: "Experiência do Hóspede",
    prompt: "Como você quer que o hóspede se sinta?",
    tip: "Descreva emoções e momentos-chave da jornada.",
    placeholder:
      "Ex.: sensação de exclusividade do check-in ao jantar, com atenção aos detalhes.",
    helper: "Foque em sensações e não apenas em características."
  },
  {
    id: "gastronomia",
    title: "Gastronomia",
    prompt: "O que destacar na oferta gastronômica?",
    tip: "Cite estilos culinários, horários e experiências especiais.",
    placeholder:
      "Ex.: restaurante com cozinha autoral regional e menu degustação às sextas.",
    helper: "Gastronomia costuma ser um fator decisivo para reservas."
  },
  {
    id: "bem-estar",
    title: "Bem-estar",
    prompt: "Quais experiências de relaxamento ou saúde existem?",
    tip: "Inclua spa, terapias, academia ou atividades ao ar livre.",
    placeholder:
      "Ex.: spa com terapias orgânicas, yoga ao nascer do sol e academia 24h.",
    helper: "Mostre como o hotel cuida do bem-estar do hóspede."
  },
  {
    id: "sustentabilidade",
    title: "Sustentabilidade",
    prompt: "Há práticas sustentáveis relevantes?",
    tip: "Seja específico e evite generalizações.",
    placeholder:
      "Ex.: reuso de água, energia solar e fornecedores locais certificados.",
    helper: "Transparência aumenta a credibilidade das ações verdes."
  },
  {
    id: "sazonalidade",
    title: "Sazonalidade",
    prompt: "Existe alguma sazonalidade ou período-chave?",
    tip: "Mencione eventos, feriados ou baixa temporada.",
    placeholder:
      "Ex.: festival de inverno em julho e baixa temporada entre março e maio.",
    helper: "Ajuda a ajustar urgência e ofertas específicas."
  },
  {
    id: "restricoes",
    title: "Restrições e Observações",
    prompt: "Há algo que não deve ser dito ou prometido?",
    tip: "Liste limitações, políticas ou mensagens proibidas.",
    placeholder:
      "Ex.: não mencionar descontos; evitar prometer vista para todos os quartos.",
    helper: "Evita desalinhamentos e riscos com compliance."
  },
  {
    id: "cta",
    title: "Chamada para Ação",
    prompt: "Qual CTA deve encerrar a comunicação?",
    tip: "Use um verbo direto e um benefício imediato.",
    placeholder:
      "Ex.: Reserve agora e garanta o melhor quarto com tarifa exclusiva.",
    helper: "A CTA precisa estar alinhada ao objetivo principal."
  }
];
