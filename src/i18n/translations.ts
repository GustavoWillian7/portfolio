export type Language = "pt" | "en";

interface Translations {
  [language: string]: {
    [key: string]: string;
  };
}

export const translations: Translations = {
  pt: {
    // Header
    "header.about": "sobre_mim",
    "header.stack": "tech_stack",
    "header.projects": "projetos",

    // Hero
    "hero.prefix": "olá, eu sou",
    "hero.titleSuffix": "",
    "hero.aboutTitle": "sobre_mim",
    "hero.aboutText":
      "Sou desenvolvedor FullStack de 24 anos, com foco em Node.js e React. Bacharel em Ciência da Computação pelo Instituto Federal Goiano - Campus Morrinhos. Cultivo uma duradoura paixão e curiosidade pela tecnologia desde criança.",
    "hero.contact": "contato",

    // Tech Stack
    "stack.title": "Tech Stack",

    // Projects
    "projects.title": "Projetos",
    "projects.sistemac.description":
      "Plataforma de gestão multitenant para restaurantes e bares, em produção, que cobre da venda à nota fiscal: PDV, mesas, totem de autoatendimento, loja online e pedidos por WhatsApp e iFood em um só painel. Inclui emissão fiscal, pagamentos por Pix, boleto e maquininha, e integração com serviços de entrega.",
    "projects.bot.description":
      "Bot autoral para Discord sobre língua japonesa. Quiz interativo, persistência de progresso dos usuários e integração com MongoDB. Em produção.",
    "projects.chat.description":
      "Bate-papo em tempo real com Node.js, Express, Socket.io e MongoDB. Comunicação bidirecional, salas e persistência de mensagens.",
    "projects.pastelaria.description":
      "Plataforma de jogos multiplayer em monorepo com Turborepo, Redis, Socket.io e Zod. Salas privadas, convidados e handlers separados por domínio.",
    "projects.reactflix.description":
      "Catálogo de filmes consumindo a API do TMDB. Interface responsiva construída com React, TypeScript e Tailwind CSS, com deploy funcional.",
    "projects.link.live": "Acesse",
    "projects.link.github": "GitHub",
    "projects.badge.production": "sistema em produção",

    // Footer
    "footer.title": "contato.sh",
    "footer.headline": "vamos conversar?",
    "footer.bottom": "desenvolvido com React + TypeScript",
  },
  en: {
    // Header
    "header.about": "about_me",
    "header.stack": "tech_stack",
    "header.projects": "projects",

    // Hero
    "hero.prefix": "hi, i'm",
    "hero.titleSuffix": "",
    "hero.aboutTitle": "about_me",
    "hero.aboutText":
      "I'm a 24-year-old Full Stack developer focused on Node.js and React, with a Bachelor's degree in Computer Science from Instituto Federal Goiano (Morrinhos campus). I've had a lasting passion and curiosity for technology since childhood.",
    "hero.contact": "contact",

    // Tech Stack
    "stack.title": "Tech Stack",

    // Projects
    "projects.title": "Projects",
    "projects.sistemac.description":
      "A multi-tenant management platform for restaurants and bars, running in production, covering everything from the sale to the tax invoice: POS, table service, self-service kiosk, online store, and WhatsApp and iFood orders in a single dashboard. It includes electronic tax invoicing, payments via Pix, boleto (Brazilian bank slip) and card terminals, and integration with delivery services.",
    "projects.bot.description":
      "Original Discord bot for Japanese language learners. Interactive quiz, user progress persistence and MongoDB integration. In production.",
    "projects.chat.description":
      "Real-time chat with Node.js, Express, Socket.io and MongoDB. Bidirectional communication, rooms and message persistence.",
    "projects.pastelaria.description":
      "Multiplayer game platform built as a monorepo with Turborepo, Redis, Socket.io and Zod. Private rooms, guests and domain-separated handlers.",
    "projects.reactflix.description":
      "Movie catalog consuming the TMDB API. Responsive interface built with React, TypeScript and Tailwind CSS, with live deploy.",
    "projects.link.live": "Live",
    "projects.link.github": "GitHub",
    "projects.badge.production": "production system",

    // Footer
    "footer.title": "contact.sh",
    "footer.headline": "let's talk?",
    "footer.bottom": "built with React + TypeScript",
  },
};
