import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink, MapPin } from "lucide-react";

const TITLE = "Mapas dos Trechos no Google Maps — Ciclo Rota da Mata Atlântica";
const DESCRIPTION =
  "Acesse os mapas interativos no Google Maps e os arquivos para download dos 9 trechos da Ciclo Rota da Mata Atlântica, de São Bernardo do Campo a Bananal.";

export const Route = createFileRoute("/googlemaps")({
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
  component: GoogleMapsPage,
});

type Trecho = {
  number: number;
  route: string;
  note?: string;
  distance: string;
  mapsUrl: string;
  downloadUrl?: string;
};

const TRECHOS: Trecho[] = [
  {
    number: 1,
    route: "São Bernardo até Taiaçupeba",
    note: "Caminho do Sal",
    distance: "48 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=1f1Gh6c9OfGmnYZ8TKaGXO0oB7V2wuPA&ll=-23.747513876882614%2C-46.34063377112942&z=12",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1HfJ5N47DOWLJp5TSrStD_De9dfO_g061",
  },
  {
    number: 2,
    route: "Taiaçupeba até Salesópolis",
    distance: "73 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=1vknoqwp5y-q_tbakKLU3Qf4nv9nbwRE&ll=-23.606386408553412%2C-45.97187904680923&z=12",
    downloadUrl: "https://drive.google.com/file/d/126AQwwr96uZP17cvQRSJS7pe_PoNsBvT/view?usp=drive_link",
  },
  {
    number: 3,
    route: "Salesópolis até Paraibuna",
    note: "+ Rota alternativa de descida para o Litoral",
    distance: "50 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=10YRzKzbM3RlVLE3eGC7IZAr_evxnYx8&ll=-23.488209430310967%2C-45.736733186035146&z=12",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1Y7o-IDpV_wIaFGa0m5v9LUIz3-pCgndU",
  },
  {
    number: 4,
    route: "Paraibuna até Natividade da Serra",
    note: "Parte da Rota Volta da Represa",
    distance: "51 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=1sNJm5i0oioAidBiuYXa73ehTa_kVfc0&ll=-23.429438262609427%2C-45.53619687353515&z=12",
  },
  {
    number: 5,
    route: "Natividade da Serra até São Luiz do Paraitinga",
    note: "PESM - Núcleo Santa Virgínia",
    distance: "65 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=191Jt7-Cf5FIUMwMz3icfT0MsfsXuoaw&ll=-23.37320888936648%2C-45.29757178928652&z=12",
  },
  {
    number: 6,
    route: "São Luiz do Paraitinga até Cunha",
    distance: "69 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=11M9z0fg7TwnnvTpB_guznLIzordAAgU&ll=-23.235259647186936%2C-45.02112715767257&z=11",
  },
  {
    number: 7,
    route: "Cunha até Campos Novos",
    distance: "48 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=1IWuBWy0F2Rps81wABXAQl6NDNJenWI0&ll=-23.04350954440369%2C-44.81106535387255&z=12",
  },
  {
    number: 8,
    route: "Campos Novos até São José do Barreiro",
    note: "Parte do Caminho Senhor Bom Jesus do Livramento",
    distance: "51 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=1LF1RnBwRrtzZSTxJPmWBVdprHsWWDSI&ll=-22.824899900365516%2C-44.72392614138802&z=12",
  },
  {
    number: 9,
    route: "São José do Barreiro até Bananal",
    note: "Parte do Caminho Senhor Bom Jesus do Livramento",
    distance: "77 km",
    mapsUrl:
      "https://www.google.com/maps/d/u/1/viewer?mid=14mbs_41jEo25eCYuGdX_jVBkC9Sl_KE&ll=-22.777816803933195%2C-44.451380650694986&z=12",
  },
];

function GoogleMapsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b-4 border-signal bg-forest text-forest-foreground">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90">
            <img
              src="/images/crma-seta.png"
              alt="Ciclo Rota da Mata Atlântica"
              className="h-7 w-auto"
            />
            <span className="font-display text-lg font-bold uppercase tracking-wide">
              Ciclo Rota <span className="text-signal">Mata Atlântica</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-muted transition-colors hover:text-signal"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao início
          </Link>
        </div>

        <div className="mx-auto max-w-5xl px-5 pb-14 pt-8 text-center">
          <span className="inline-block rounded-full bg-signal px-3.5 py-1 font-display text-xs font-bold uppercase tracking-[0.15em] text-signal-foreground">
            9 Trechos Mapeados
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
            Mapas no Google Maps
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-forest-muted">
            Abra cada trecho no Google Maps ou baixe o arquivo da rota para acompanhar o trajeto de
            São Bernardo do Campo a Bananal.
          </p>
        </div>
      </header>

      <main className="mx-auto -mt-7 max-w-5xl px-4 pb-16 sm:px-6">
        <div className="space-y-4">
          {TRECHOS.map((trecho) => (
            <article
              key={trecho.number}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-forest font-display text-xl font-extrabold text-signal">
                  {trecho.number}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      Trecho {trecho.number}
                    </span>
                    <span className="rounded-full bg-signal/25 px-2.5 py-0.5 text-xs font-semibold text-foreground">
                      {trecho.distance}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight">
                    {trecho.route}
                  </h2>
                  {trecho.note ? (
                    <p className="mt-1 text-sm text-muted-foreground">{trecho.note}</p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                {trecho.downloadUrl ? (
                  <a
                    href={trecho.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download
                  </a>
                ) : null}
                <a
                  href={trecho.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2 text-sm font-semibold text-signal-foreground transition-opacity hover:opacity-90"
                >
                  <MapPin className="size-4" aria-hidden="true" />
                  Abrir no Google Maps
                  <ExternalLink className="size-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="bg-forest text-forest-muted">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm">
          <p>CRMA · Ciclo Rota da Mata Atlântica</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/politica-de-privacidade" className="hover:text-signal">
              Política de Privacidade
            </Link>
            <Link to="/" className="hover:text-signal">
              Voltar ao site
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
