// Configurações centralizadas do site.
// Edite este arquivo para personalizar o curso, preços e links de checkout
// sem precisar mexer nos componentes.

export const siteConfig = {
  courseName: "Eletrônica Prática com IoT",
  shortName: "EP IoT",
  tagline: "Curso online de eletrônica, soldagem, microcontroladores e IoT",

  // Link principal de checkout — substitua quando integrar com Hotmart/Eduzz/Kiwify/Stripe etc.
  checkoutUrl: "#oferta",

  // CTAs secundários
  whatsappUrl: "https://wa.me/5500000000000?text=Tenho%20interesse%20no%20curso%20de%20Eletr%C3%B4nica",
  leadFormUrl: "#lead",

  // Redes sociais (opcional — preencha o que existir)
  social: {
    instagram: "",
    youtube: "",
    linkedin: "",
  },

  // Oferta
  pricing: {
    fullPrice: "R$ 597",
    promoPrice: "R$ 397",
    installments: "12x de R$ 39,72",
    discount: "33% OFF de lançamento",
  },

  // Instrutor — substitua pelos seus dados reais
  instructor: {
    name: "Nome do Instrutor",
    title: "Professor, Pesquisador e Maker",
    bio: "Profissional com experiência em ensino, prototipagem, cultura maker, eletrônica aplicada, IoT e desenvolvimento de projetos educacionais e tecnológicos. A proposta é aproximar o estudante da prática, mostrando como transformar componentes, sensores e microcontroladores em soluções reais.",
    credentials: [
      "Atuação em laboratório maker e projetos de prototipagem",
      "Pesquisa aplicada em IoT e redes comunitárias",
      "Mais de 10 anos lecionando computação e eletrônica",
      "Coordenação de programas de incubação tecnológica",
    ],
  },

  // Garantia
  guarantee: {
    days: 7,
    enabled: true,
  },
};

export type SiteConfig = typeof siteConfig;
