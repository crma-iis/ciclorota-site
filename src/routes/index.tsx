import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  Footprints,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  TrainFront,
  Waypoints,
} from "lucide-react";

import heroPhoto from "@/assets/ciclistas-serra-do-mar.jpg.asset.json";
import logoArrow from "@/assets/crma-seta.png.asset.json";
import groupPhoto from "@/assets/grupo-ciclistas.png.asset.json";
import routeMap from "@/assets/mapa-da-rota.png.asset.json";
import stoneMarker from "@/assets/marco-pedra.png.asset.json";
import paintingSign from "@/assets/pintura-sinalizacao.png.asset.json";
import saltPathSign from "@/assets/placa-caminho-do-sal.png.asset.json";
import treeSign from "@/assets/sinalizacao-arvore.png.asset.json";
import { Button } from "@/components/ui/button";

const TITLE = "Ciclo Rota da Mata Atlântica — 550 km de bicicleta ou a pé";
const DESCRIPTION =
  "Uma ciclorrota de 550 km que liga a Estrada Caminhos do Mar a Bananal por caminhos históricos, parques e comunidades da Mata Atlântica paulista.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#rota", label: "A rota" },
  { href: "#mapa", label: "Mapa" },
  { href: "#sinalizacao", label: "Sinalização" },
  { href: "#acoes", label: "Ações" },
  { href: "#contato", label: "Contato" },
];

const STATS = [
  { value: "550 km", label: "de superação" },
  { value: "9", label: "trechos mapeados" },
  { value: "2", label: "jeitos de ir: de bike ou a pé" },
  { value: "SP → Bananal", label: "do Caminhos do Mar à divisa" },
];

const PILLARS = [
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

const PARKS = [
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

const CONNECTIONS = [
  "Rota Márcia Prado",
  "Caminho Passos do Padre Capra",
  "Rota da Luz",
  "Caminho dos Vales",
  "Estrada Real",
  "Caminho da Fé",
  "Caminho Senhor Bom Jesus do Livramento",
];

const SEGMENT_ONE = [
  { place: "Estrada Velha do Mar", km: "16 km" },
  { place: "SP-122", km: "10 km" },
  { place: "Paranapiacaba", km: "17,5 km" },
  { place: "Quatinga", km: "10 km" },
  { place: "Taiaçupeba", km: null },
];

const SIGNAGE = [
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

const ACTIONS = [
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

function Eyebrow({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] ${
        onDark ? "text-signal" : "text-primary"
      }`}
    >
      <span className="tread h-2 w-10" aria-hidden="true" />
      {children}
    </p>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#topo" className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-sm bg-signal px-2 py-1.5">
              <img src={logoArrow.url} alt="" className="h-7 w-auto" />
            </span>
            <span className="truncate font-display text-xl font-bold uppercase tracking-wide text-forest-foreground">
              CRMA
            </span>
          </a>
          <nav aria-label="Seções" className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-forest-foreground/85 transition-colors hover:text-signal"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button
            asChild
            size="sm"
            className="shrink-0 bg-signal font-semibold text-signal-foreground hover:bg-signal/90"
          >
            <a href="#contato">Fale conosco</a>
          </Button>
        </div>
      </header>

      <main id="topo">
        {/* Abertura */}
        <section className="relative isolate flex min-h-[min(92vh,54rem)] items-end overflow-hidden bg-forest">
          <img
            src={heroPhoto.url}
            alt="Ciclistas em estrada de terra entre a mata, com serras cobertas de neblina ao fundo"
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[78%_center]"
          />
          <div
            className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/55 to-forest/30"
            aria-hidden="true"
          />
          <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-32">
            <p className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-signal">
              <span className="tread h-2 w-10" aria-hidden="true" />
              Cicloturismo no Estado de São Paulo
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-6xl font-extrabold uppercase leading-[0.98] text-forest-foreground sm:text-7xl lg:text-8xl">
              Ciclo Rota da <span className="text-signal">Mata Atlântica</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-forest-foreground/90 sm:text-xl">
              550 km de superação, conexão de paisagens e valorização da cultura de preservação e
              da economia local.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-signal text-base font-semibold text-signal-foreground hover:bg-signal/90"
              >
                <a href="#rota">
                  Conheça a rota <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-forest-foreground/50 bg-transparent text-base font-semibold text-forest-foreground hover:bg-forest-foreground/10 hover:text-forest-foreground"
              >
                <a href="#contato">Seja parceiro</a>
              </Button>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-forest-foreground/25 pt-6 lg:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-bold uppercase text-signal sm:text-4xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-sm text-forest-foreground/80">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Conceito */}
        <section id="rota" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <Eyebrow>O conceito</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                Um caminho de natureza sobre antigos caminhos históricos
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                A CRMA é uma ciclorrota já pré-mapeada que cria uma rota turística para ser
                percorrida de bicicleta, seu foco principal, ou a pé. São mais de 500 km, ora
                margeando, ora adentrando diversas Unidades de Conservação.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
                <span className="inline-flex items-center gap-2 rounded-sm bg-secondary px-3 py-2 text-secondary-foreground">
                  <Bike className="size-4" aria-hidden="true" /> De bicicleta
                </span>
                <span className="inline-flex items-center gap-2 rounded-sm bg-secondary px-3 py-2 text-secondary-foreground">
                  <Footprints className="size-4" aria-hidden="true" /> A pé
                </span>
                <span className="inline-flex items-center gap-2 rounded-sm bg-secondary px-3 py-2 text-secondary-foreground">
                  <TrainFront className="size-4" aria-hidden="true" /> Acesso pela CPTM
                </span>
              </div>
            </div>
            <figure className="relative">
              <img
                src={groupPhoto.url}
                alt="Grupo de ciclistas com suas bicicletas em estrada de terra na entrada de um parque"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-md object-cover"
              />
              <span className="tread absolute -bottom-3 left-6 h-3 w-40" aria-hidden="true" />
            </figure>
          </div>

          <ul className="mt-16 grid gap-px overflow-hidden rounded-md border bg-border md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="bg-card p-7">
                <pillar.icon className="size-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-muted-foreground">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Mapa */}
        <section id="mapa" className="border-y bg-secondary/50">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <Eyebrow>O percurso</Eyebrow>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <h2 className="font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                Do Caminhos do Mar a Bananal, em nove trechos
              </h2>
              <p className="text-lg text-muted-foreground">
                A rota sai do alto da Serra do Mar, passa por Mogi das Cruzes, Paraibuna,
                Natividade da Serra e Cunha e termina em Bananal, já na Serra da Bocaina.
              </p>
            </div>

            <figure className="mt-10 overflow-hidden rounded-md border bg-card">
              <img
                src={routeMap.url}
                alt="Mapa do traçado da Ciclo Rota da Mata Atlântica, de São Bernardo do Campo a Bananal"
                loading="lazy"
                className="w-full"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  Traçado pré-mapeado da CRMA
                </span>
                <a
                  href="https://ciclorotadamataatlantica.tur.br/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Ver mapas por trecho no site da rota
                </a>
              </figcaption>
            </figure>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <article className="rounded-md border bg-card p-7">
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                  Trecho 1
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold uppercase">Caminho do Sal</h3>
                <p className="mt-2 text-muted-foreground">
                  Da Estrada Velha do Mar a Taiaçupeba, em Mogi das Cruzes.
                </p>
                <ol className="mt-7 space-y-0">
                  {SEGMENT_ONE.map((stop) => (
                    <li key={stop.place} className="relative pb-6 pl-8 last:pb-0">
                      <span
                        className="absolute left-0 top-1 size-4 rounded-full border-4 border-primary bg-card"
                        aria-hidden="true"
                      />
                      {stop.km ? (
                        <span
                          className="absolute bottom-0 left-[7px] top-5 border-l-2 border-dashed border-primary/40"
                          aria-hidden="true"
                        />
                      ) : null}
                      <p className="font-semibold leading-tight">{stop.place}</p>
                      {stop.km ? (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {stop.km} até o próximo ponto
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </article>

              <div className="grid gap-6">
                <article className="rounded-md bg-forest p-7 text-forest-foreground">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-signal">
                    Trechos 8 e 9
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold uppercase leading-none">
                    Junto ao Caminho Senhor Bom Jesus do Livramento
                  </h3>
                  <p className="mt-3 text-forest-muted">
                    Na reta final até Bananal, a rota compartilha o traçado e os marcos de
                    quilometragem desse caminho.
                  </p>
                </article>
                <article className="rounded-md border bg-card p-7">
                  <h3 className="font-display text-2xl font-bold uppercase">
                    Conexões com outras rotas
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {CONNECTIONS.map((name) => (
                      <li
                        key={name}
                        className="rounded-sm bg-accent px-2.5 py-1 text-sm font-medium text-accent-foreground"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl font-bold uppercase">
                Unidades de Conservação no caminho
              </h3>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                PESM é o Parque Estadual Serra do Mar; a rota passa por oito de seus núcleos.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PARKS.map((name) => (
                  <li
                    key={name}
                    className="rounded-sm border border-primary/30 bg-card px-3 py-1.5 text-sm font-medium"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sinalização */}
        <section id="sinalizacao" className="bg-forest text-forest-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <Eyebrow onDark>Sinalização</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                  Siga a seta amarela
                </h2>
                <p className="mt-6 text-lg text-forest-muted">
                  A rota adota o padrão da Rede Brasileira e da Rede Paulista de Trilhas: uma
                  identidade única, que evita a poluição visual de várias marcas pelo caminho.
                </p>
                <div className="mt-8 inline-block rounded-md bg-signal p-6">
                  <img
                    src={logoArrow.url}
                    alt="Seta preta da Ciclo Rota da Mata Atlântica com pegadas e um tucano amarelos"
                    loading="lazy"
                    className="h-28 w-auto sm:h-36"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <img
                  src={paintingSign.url}
                  alt="Duas pessoas pintando uma pegada amarela em uma árvore com um molde"
                  loading="lazy"
                  className="col-span-2 aspect-[16/9] w-full rounded-md object-cover"
                />
                <img
                  src={treeSign.url}
                  alt="Tronco de árvore com seta e pegadas pintadas em amarelo e preto"
                  loading="lazy"
                  className="aspect-square w-full rounded-md object-cover"
                />
                <img
                  src={stoneMarker.url}
                  alt="Pedra no gramado com seta amarela pintada"
                  loading="lazy"
                  className="aspect-square w-full rounded-md object-cover"
                />
              </div>
            </div>

            <ul className="mt-16 grid gap-8 border-t border-forest-foreground/20 pt-10 md:grid-cols-3">
              {SIGNAGE.map((item, index) => (
                <li key={item.title}>
                  <span className="font-display text-4xl font-extrabold text-signal">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-forest-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ações */}
        <section id="acoes" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Ações</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                O que já foi feito e o que vem a seguir
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                A rota avança em parceria com o poder público, o trade turístico e quem pedala.
              </p>
              <img
                src={saltPathSign.url}
                alt="Placas informativas do Caminho do Sal fixadas em uma árvore"
                loading="lazy"
                className="mt-8 hidden aspect-[4/3] w-full rounded-md object-cover lg:block"
              />
            </div>
            <ol className="divide-y border-y">
              {ACTIONS.map((action) => (
                <li
                  key={action.title}
                  className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <span
                    className={`h-fit w-fit rounded-sm px-2.5 py-1 font-display text-sm font-bold uppercase tracking-wider ${
                      action.status === "Realizado"
                        ? "bg-primary text-primary-foreground"
                        : action.status === "Em breve"
                          ? "bg-muted text-muted-foreground"
                          : "bg-signal text-signal-foreground"
                    }`}
                  >
                    {action.status}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-tight">
                      {action.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{action.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="bg-signal text-signal-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.9] sm:text-6xl">
                Faça parte da rota
              </h2>
              <p className="mt-6 max-w-xl text-lg">
                É prefeitura, pousada, restaurante, oficina, guia ou clube de ciclismo? Fale com a
                coordenação e ajude a levar a Ciclo Rota da Mata Atlântica até a sua cidade.
              </p>
            </div>
            <address className="rounded-md bg-forest p-7 not-italic text-forest-foreground">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-signal">
                Contato
              </p>
              <p className="mt-2 font-display text-3xl font-bold uppercase">Carlos Nunes</p>
              <p className="mt-1 text-forest-muted">
                Instituto Ilhabela Sustentável · Rede Litoral Norte Sustentável
              </p>
              <ul className="mt-6 space-y-3">
                <li>
                  <a
                    href="mailto:carlos.nunes@iis.org.br"
                    className="inline-flex min-w-0 items-center gap-3 font-medium hover:text-signal"
                  >
                    <Mail className="size-5 shrink-0 text-signal" aria-hidden="true" />
                    <span className="break-all">carlos.nunes@iis.org.br</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+5512997937853"
                    className="inline-flex items-center gap-3 font-medium hover:text-signal"
                  >
                    <Phone className="size-5 shrink-0 text-signal" aria-hidden="true" />
                    +55 12 99793 7853
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-forest-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm">
          <p>CRMA · Ciclo Rota da Mata Atlântica</p>
          <a
            href="https://ciclorotadamataatlantica.tur.br/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-signal"
          >
            ciclorotadamataatlantica.tur.br
          </a>
        </div>
      </footer>
    </div>
  );
}
