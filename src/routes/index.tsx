import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bike,
  Footprints,
  Mail,
  MapPin,
  Phone,
  TrainFront,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ACTIONS,
  CONNECTIONS,
  NAV,
  PARKS,
  PILLARS,
  PLAY_STORE_URL,
  SEGMENT_ONE,
  SIGNAGE,
  STATS,
} from "@/data/home-content";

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
      <header className="absolute inset-x-0 top-0 z-20 border-b border-forest-foreground/10 bg-forest/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#topo" className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 rounded-sm bg-signal px-2 py-1.5">
              <img src="/images/crma-seta.png" alt="" className="h-7 w-auto" />
            </span>
            <span className="truncate font-display text-xl font-bold uppercase tracking-wide text-forest-foreground">
              CRMA
            </span>
          </a>
          <nav aria-label="Seções" className="hidden items-center gap-5 md:flex lg:gap-7">
            {NAV.map((item) =>
              "to" in item ? (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm font-semibold text-forest-foreground transition-colors hover:text-signal"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-sm font-semibold text-forest-foreground transition-colors hover:text-signal"
                >
                  {item.label}
                </a>
              ),
            )}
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
            src="/images/ciclistas-serra-do-mar.jpg"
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
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              >
                <img
                  src="/images/google-play-badge.png"
                  alt="Disponível no Google Play — Passaporte Ciclorota"
                  className="h-12 w-auto"
                />
              </a>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-forest-foreground/50 bg-forest/40 text-base font-semibold text-forest-foreground hover:bg-forest-foreground/15 hover:text-forest-foreground"
              >
                <a href="#rota">
                  Conheça a rota <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-forest-foreground/50 bg-forest/40 text-base font-semibold text-forest-foreground hover:bg-forest-foreground/15 hover:text-forest-foreground"
              >
                <a href="#contato">Seja parceiro</a>
              </Button>
            </div>
            <p className="mt-3 text-sm text-forest-foreground/80">
              Use o aplicativo oficial <strong className="text-signal">Passaporte Ciclorota</strong>{" "}
              para marcar os trechos, fazer check-in nos checkpoints e emitir seu certificado.
            </p>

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
                src="/images/grupo-ciclistas.png"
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
                src="/images/mapa-da-rota.png"
                alt="Mapa do traçado da Ciclo Rota da Mata Atlântica, de São Bernardo do Campo a Bananal"
                loading="lazy"
                className="w-full"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  Traçado pré-mapeado da CRMA
                </span>
                <Link
                  to="/googlemaps"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Ver mapas por trecho no Google Maps
                </Link>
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
                    src="/images/crma-seta.png"
                    alt="Seta preta da Ciclo Rota da Mata Atlântica com pegadas e um tucano amarelos"
                    loading="lazy"
                    className="h-28 w-auto sm:h-36"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/pintura-sinalizacao.png"
                  alt="Duas pessoas pintando uma pegada amarela em uma árvore com um molde"
                  loading="lazy"
                  className="col-span-2 aspect-[16/9] w-full rounded-md object-cover"
                />
                <img
                  src="/images/sinalizacao-arvore.png"
                  alt="Tronco de árvore com seta e pegadas pintadas em amarelo e preto"
                  loading="lazy"
                  className="aspect-square w-full rounded-md object-cover"
                />
                <img
                  src="/images/marco-pedra.png"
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
                src="/images/placa-caminho-do-sal.png"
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
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              <img
                src="/images/google-play-badge.png"
                alt="Disponível no Google Play — Passaporte Ciclorota"
                className="h-14 w-auto"
              />
            </a>
            <p className="text-sm text-muted-foreground">
              Marque suas trilhas e faça check-in nos checkpoints com o{" "}
              <strong className="text-foreground">Passaporte Ciclorota</strong>.
            </p>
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
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/como-usar" className="hover:text-signal">
              Como usar
            </Link>
            <Link to="/googlemaps" className="hover:text-signal">
              Google Maps
            </Link>
            <a
              href="https://www.strava.com/athletes/ciclorotadamataatlantica"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-signal"
            >
              Strava
            </a>
            <a
              href="https://sites.google.com/view/ciclorotadamataatlantica/wikiloc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-signal"
            >
              Wikiloc
            </a>
            <Link to="/politica-de-privacidade" className="hover:text-signal">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
