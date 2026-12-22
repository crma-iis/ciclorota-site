import { ShieldCheck, Sprout, Waypoints } from "lucide-react";

// TODO: atualizar caso o link final na Google Play Store seja diferente
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=br.tur.ciclorotadamataatlantica.passaporte";

export type NavItem =
  | { label: string; to: "/googlemaps" | "/como-usar" }
  | { label: string; href: string; external?: boolean };

export const NAV: NavItem[] = [
  { href: "#rota", label: "A rota" },
  { href: "#mapa", label: "Mapa" },
  { href: "#sinalizacao", label: "Sinalização" },
  { href: "#acoes", label: "Ações" },
  { to: "/como-usar", label: "Como usar" },
  { to: "/googlemaps", label: "Google Maps" },
  {
    href: "https://www.strava.com/athletes/ciclorotadamataatlantica",
    label: "Strava",
    external: true,
  },
  {
    href: "https://sites.google.com/view/ciclorotadamataatlantica/wikiloc",
    label: "Wikiloc",
    external: true,
  },
];

export const STATS = [
  { value: "550 km", label: "de superação" },
  { value: "9", label: "trechos mapeados" },
  { value: "2", label: "jeitos de ir: de bike ou a pé" },
  { value: "SP → Bananal", label: "do Caminhos do Mar à divisa" },
];

export const PILLARS = [
  {
    icon: Waypoints,
    title: "Caminhos que já existem",
    text: "A rota conecta caminhos antigos, estradas vicinais e trechos de fazendas, passando por diversos parques e suas áreas de amortecimento.",
  },
  {
    icon: Sprout,
    title: "Renda para quem vive no entorno",
    text: "O traçado privilegia bairros e comunidades vizinhas às áreas protegidas, gerando renda e fomentando o ecoturismo.",
  },
  {
    icon: ShieldCheck,
    title: "Mobilidade e segurança",
    text: "O percurso começa na Estrada Caminhos do Mar, com opção de início na estação Rio Grande da Serra da CPTM, e cruza o nordeste paulista até Bananal.",
  },
];

export const PARKS = [
  "Parque das Neblinas",
  "PESM Itutinga-Pilões",
  "PESM Bertioga",
  "PESM São Sebastião",
  "PESM Padre Dória",
  "PESM Caraguatatuba",
  "PESM Santa Virgínia",
  "PESM Picinguaba",
  "PESM Cunha",
];

export const CONNECTIONS = [
  "Rota Márcia Prado",
  "Caminho Passos do Padre Capra",
  "Rota da Luz",
  "Caminho dos Vales",
  "Estrada Real",
  "Caminho da Fé",
  "Caminho Senhor Bom Jesus do Livramento",
];

export const SEGMENT_ONE = [
  { place: "Estrada Velha do Mar", km: "16 km" },
  { place: "SP-122", km: "10 km" },
  { place: "Paranapiacaba", km: "17,5 km" },
  { place: "Quatinga", km: "10 km" },
  { place: "Taiaçupeba", km: null },
];

export const SIGNAGE = [
  {
    title: "Rústica, pintada no caminho",
    text: "Setas e pegadas aplicadas em árvores, pedras e mourões, sem necessidade de placas ou posteamento.",
  },
  {
    title: "Informativa em cada trecho",
    text: "Painéis nos inícios e fins de cada trecho indicam distâncias e o que vem pela frente.",
  },
  {
    title: "Atenção onde é preciso",
    text: "Avisos de travessia de rodovia e cascalho solto, além de marcos de quilometragem ao longo da rota.",
  },
];

export const ACTIONS = [
  {
    status: "Realizado",
    title: "Visita técnica de pré-mapeamento",
    text: "Em 2019, uma comissão mista com as Secretarias Estaduais de Meio Ambiente (incluindo a Fundação Florestal) e de Turismo, clubes de cicloturismo e cicloativistas percorreu a rota.",
  },
  {
    status: "Em andamento",
    title: "Articulação com os municípios",
    text: "Conversas com prefeituras e trade turístico, em conjunto com a Secretaria de Turismo e Viagens do Estado de São Paulo.",
  },
  {
    status: "Em andamento",
    title: "Sinalização da rota",
    text: "Definição de logotipo e aplicação da sinalização rústica e informativa em cada trecho.",
  },
  {
    status: "Em andamento",
    title: "Mapeamento da cadeia produtiva",
    text: "Locais de alimentação, hospedagem e manutenção de bicicletas, incluindo sedes de parques com hospedagem.",
  },
  {
    status: "Em andamento",
    title: "Mapas e materiais",
    text: "Mapas divididos por trechos, material gráfico e digital e divulgação em mídias especializadas.",
  },
  {
    status: "Em desenvolvimento",
    title: "Aplicativo da rota",
    text: "Um app para acompanhar o percurso, próprio ou integrado ao eTrilhas.",
  },
  {
    status: "Em breve",
    title: "Cadastro de parceiros",
    text: "Um espaço no site para pousadas, restaurantes, oficinas e guias se cadastrarem.",
  },
  {
    status: "Em breve",
    title: "Pré-lançamento",
    text: "Um trecho percorrido por um grupo de ciclistas convidados.",
  },
];
