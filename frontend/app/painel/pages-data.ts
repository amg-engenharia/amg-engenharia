export type SitePage = {
  title: string;
  route: string;
  description: string;
  category: "institucional" | "landing";
  tag: string;
};

export const sitePages: SitePage[] = [
  {
    title: "Página Inicial",
    route: "/",
    description:
      "Home institucional com apresentação da empresa, indicadores de resultado e canais de contato.",
    category: "institucional",
    tag: "Home",
  },
  {
    title: "A AMG",
    route: "/a-amg",
    description:
      "Institucional sobre a empresa: história, missão, valores e diferenciais.",
    category: "institucional",
    tag: "Sobre",
  },
  {
    title: "Especialidades",
    route: "/especialidades",
    description:
      "Áreas técnicas de atuação e especialidades de engenharia da AMG.",
    category: "institucional",
    tag: "Serviços",
  },
  {
    title: "Soluções Inteligentes",
    route: "/solucoes",
    description:
      "Apresentação das soluções e metodologias oferecidas pela empresa.",
    category: "institucional",
    tag: "Soluções",
  },
  {
    title: "Contato",
    route: "/contato",
    description:
      "Canais de atendimento, formulário e informações para contato comercial.",
    category: "institucional",
    tag: "Contato",
  },
  {
    title: "Infraestrutura Industrial",
    route: "/infraestrutura-industrial",
    description:
      "Landing page de captação focada em reformas, ampliações e adequações normativas (NR-10, NR-13, NR-18, NR-35) para plantas industriais.",
    category: "landing",
    tag: "Captação B2B",
  },
];
