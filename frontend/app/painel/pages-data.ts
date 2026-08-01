export type SitePage = {
  title: string;
  route: string;
  description: string;
  category: "institucional" | "landing";
};

export const sitePages: SitePage[] = [
  {
    title: "Página Inicial",
    route: "/",
    description:
      "Home institucional com apresentação da empresa, indicadores de resultado e canais de contato.",
    category: "institucional",
  },
  {
    title: "A AMG",
    route: "/a-amg",
    description:
      "Institucional sobre a empresa: história, missão, valores e diferenciais.",
    category: "institucional",
  },
  {
    title: "Especialidades",
    route: "/especialidades",
    description:
      "Áreas técnicas de atuação e especialidades de engenharia da AMG.",
    category: "institucional",
  },
  {
    title: "Soluções Inteligentes",
    route: "/solucoes",
    description:
      "Apresentação das soluções e metodologias oferecidas pela empresa.",
    category: "institucional",
  },
  {
    title: "Contato",
    route: "/contato",
    description:
      "Canais de atendimento, formulário e informações para contato comercial.",
    category: "institucional",
  },
  {
    title: "Infraestrutura Industrial",
    route: "/infraestrutura-industrial",
    description:
      "Landing page de captação focada em reformas, ampliações e adequações normativas para plantas industriais.",
    category: "landing",
  },
  {
    title: "Construção e Ampliação",
    route: "/construcao-e-ampliacao",
    description:
      "Landing page de captação focada em construção de galpões industriais, centros logísticos e empreendimentos Turn Key.",
    category: "landing",
  },
  {
    title: "Laudos e Ensaios",
    route: "/laudos-e-ensaios",
    description:
      "Landing page de captação focada em ensaios técnicos, laudos, inspeções e comissionamento de sistemas preventivos contra incêndio.",
    category: "landing",
  },
  {
    title: "PPCI",
    route: "/ppci",
    description:
      "Landing page de captação focada em projeto, execução e regularização do Sistema Preventivo Contra Incêndio junto ao Corpo de Bombeiros Militar.",
    category: "landing",
  },
  {
    title: "Qualificação Térmica",
    route: "/qualificacao-termica",
    description:
      "Landing page de captação focada em estudos de Qualificação Térmica para ambientes climatizados, refrigerados e congelados.",
    category: "landing",
  },
];
