import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, HelpCircle, Smartphone, WifiOff } from "lucide-react";

import { PLAY_STORE_URL } from "@/data/home-content";

const TITLE = "Como usar o app Passaporte Ciclorota — Guia do Ciclista";
const DESCRIPTION =
  "Manual passo a passo para usar o aplicativo Passaporte Ciclorota: criar conta, escanear QR Codes, usar offline na trilha e baixar seu certificado.";

export const Route = createFileRoute("/como-usar")({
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
  component: ComoUsarPage,
});

const CHECKLIST = [
  "Estar logado na sua conta dentro do aplicativo.",
  "Permissão de Câmera liberada para o aplicativo.",
  "GPS / Localização do celular ligado e permissão liberada para o aplicativo.",
  "Apontar para o QR Code oficial fixado na placa daquele checkpoint.",
  "Estar fisicamente no local (dentro do raio permitido, por padrão 100 metros).",
  "Não repetir o mesmo ponto (cada checkpoint conta uma única vez por ciclista).",
];

const SCAN_RESULTS = [
  {
    status: "Checkpoint registrado",
    meaning: "Deu tudo certo e seu progresso foi atualizado.",
    action: "Pode seguir para o próximo ponto!",
    badgeClass: "bg-primary text-primary-foreground",
  },
  {
    status: "Checkpoint salvo offline",
    meaning: "Você estava sem internet, mas o registro foi guardado no celular.",
    action: "Nada! Ele será enviado automaticamente quando o sinal voltar.",
    badgeClass: "bg-signal text-signal-foreground",
  },
  {
    status: "Checkpoint já registrado",
    meaning: "Você já havia escaneado esse mesmo ponto antes.",
    action: "Cada checkpoint conta apenas uma vez.",
    badgeClass: "bg-muted text-foreground",
  },
  {
    status: "Check-in rejeitado",
    meaning: "A verificação de distância indicou que você está longe do local.",
    action: "Aproxime-se do ponto físico com o GPS ligado e tente novamente.",
    badgeClass: "bg-signal/40 text-foreground",
  },
  {
    status: "QR Code não reconhecido",
    meaning: "O código apontado não pertence à Ciclorota.",
    action: "Confira se está apontando para a placa oficial do checkpoint.",
    badgeClass: "bg-destructive/15 text-destructive",
  },
];

function ComoUsarPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b-4 border-signal bg-forest text-forest-foreground">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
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

        <div className="mx-auto max-w-4xl px-5 pb-14 pt-8 text-center">
          <span className="inline-block rounded-full bg-signal px-3.5 py-1 font-display text-xs font-bold uppercase tracking-[0.15em] text-signal-foreground">
            Passaporte Digital
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
            Como Usar o Aplicativo
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-forest-muted">
            Guia passo a passo para quem vai pedalar ou caminhar usando o{" "}
            <strong className="text-forest-foreground">Passaporte Ciclorota</strong> — funciona
            inclusive sem internet na trilha.
          </p>
        </div>
      </header>

      <main className="mx-auto -mt-7 max-w-4xl px-4 pb-16 sm:px-6">
        <article className="space-y-8 rounded-2xl border border-border bg-card p-6 shadow-md sm:p-10">
          {/* Índice + Download */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-background p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.15em] text-primary">
                Baixe o aplicativo oficial
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Instale o Passaporte Ciclorota antes de ir para a trilha e crie sua conta com
                antecedência.
              </p>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 self-start rounded-lg transition-transform hover:scale-[1.02] sm:self-center"
            >
              <img
                src="/images/google-play-badge.png"
                alt="Disponível no Google Play — Passaporte Ciclorota"
                className="h-12 w-auto"
              />
            </a>
          </div>

          <nav aria-label="Índice do guia" className="rounded-xl bg-muted/50 p-5">
            <p className="font-display text-sm font-bold uppercase tracking-[0.15em] text-foreground">
              Neste guia
            </p>
            <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <li>
                <a href="#conta" className="font-medium text-primary hover:underline">
                  1. Criando sua conta e primeiro acesso
                </a>
              </li>
              <li>
                <a href="#telas" className="font-medium text-primary hover:underline">
                  2. Conhecendo as telas do aplicativo
                </a>
              </li>
              <li>
                <a href="#qrcode" className="font-medium text-primary hover:underline">
                  3. Como ler o QR Code (check-in)
                </a>
              </li>
              <li>
                <a href="#offline" className="font-medium text-primary hover:underline">
                  4. Checklist e modo sem internet (Offline)
                </a>
              </li>
              <li>
                <a href="#certificado" className="font-medium text-primary hover:underline">
                  5. Como funciona o Certificado em PDF
                </a>
              </li>
              <li>
                <a href="#perfil" className="font-medium text-primary hover:underline">
                  6. Perfil, configurações e suporte
                </a>
              </li>
            </ol>
          </nav>

          {/* 1. Conta */}
          <section id="conta" className="space-y-3 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              1. Criando sua conta e primeiro acesso
            </h2>
            <ol className="list-decimal space-y-2 pl-5 leading-relaxed">
              <li>
                Abra o aplicativo e, na tela inicial, toque em <strong>Crie aqui</strong>.
              </li>
              <li>
                Preencha seu <strong>E-mail</strong>, escolha uma <strong>Senha</strong> e toque em{" "}
                <strong>Criar Conta</strong>. Se o app pedir confirmação por e-mail, abra sua caixa
                de entrada (ou Spam) e toque no link antes de fazer login.
              </li>
              <li>
                No primeiro acesso, informe seu <strong>nome completo</strong> na tela{" "}
                <em>&ldquo;Como podemos te chamar?&rdquo;</em>.
              </li>
            </ol>
            <p className="rounded-lg border-l-4 border-signal bg-signal/15 px-4 py-3 text-sm">
              <strong>Dica:</strong> escreva seu nome exatamente como deseja que ele apareça no{" "}
              <strong>Certificado de Conclusão</strong>. Se precisar corrigir depois, acesse{" "}
              <strong>Perfil &gt; Meu perfil</strong>.
            </p>
          </section>

          {/* 2. Telas */}
          <section id="telas" className="space-y-4 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              2. Conhecendo as telas do aplicativo
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-display text-lg font-bold uppercase">Início</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mostra seu progresso (ex.: <em>3 de 10 checkpoints</em>), o botão{" "}
                  <strong>Escanear Checkpoint</strong>, avisos de registros pendentes sem internet e
                  o cartão de resgate do certificado.
                </p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-display text-lg font-bold uppercase">Rota</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Lista numerada de todos os checkpoints (azul = pendente, verde = visitado). Ao
                  tocar em um ponto, você vê fotos, descrição, <strong>Traçar Rota</strong> e{" "}
                  <strong>Ver no Wikiloc</strong>.
                </p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-display text-lg font-bold uppercase">Perfil</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Exibe seu histórico de check-ins com data e hora, atalho para baixar o certificado,
                  edição de foto/nome, configurações e ajuda.
                </p>
              </div>
            </div>
          </section>

          {/* 3. QR Code */}
          <section id="qrcode" className="space-y-4 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              3. Como ler o QR Code (fazer check-in)
            </h2>
            <ol className="list-decimal space-y-2 pl-5 leading-relaxed">
              <li>
                Ao chegar fisicamente a um ponto da trilha, abra a aba <strong>Início</strong> e
                toque em <strong>Escanear Checkpoint</strong>.
              </li>
              <li>
                Na primeira vez, permita o acesso à <strong>Câmera</strong> e à{" "}
                <strong>Localização (GPS)</strong> durante o uso do app.
              </li>
              <li>
                Enquadre o <strong>QR Code oficial</strong> da placa e aguarde alguns segundos
                enquanto aparece <em>&ldquo;Obtendo localização GPS...&rdquo;</em>.
              </li>
            </ol>

            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60 font-display uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Mensagem no app</th>
                    <th className="px-4 py-3">O que significa</th>
                    <th className="px-4 py-3">O que fazer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SCAN_RESULTS.map((row) => (
                    <tr key={row.status}>
                      <td className="px-4 py-3 align-top">
                        <span
                          className={`inline-block rounded-sm px-2 py-0.5 text-xs font-semibold ${row.badgeClass}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">{row.meaning}</td>
                      <td className="px-4 py-3 align-top">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Checklist & Offline */}
          <section id="offline" className="space-y-4 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              4. Checklist e modo sem internet (Offline)
            </h2>
            <ul className="space-y-2">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-border bg-muted/40 p-5">
              <p className="flex items-center gap-2 font-display text-lg font-bold uppercase">
                <WifiOff className="size-5 text-primary" aria-hidden="true" />
                Funciona mesmo sem sinal de celular
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                O GPS do celular funciona sem internet. Se você escanear o QR Code em um trecho sem
                sinal, o registro fica salvo como <strong>Pendente de envio</strong>. Quando voltar
                a ter internet, abra a aba <strong>Início</strong> (ou acesse{" "}
                <strong>Perfil &gt; Configurações &gt; Forçar Sincronização</strong>) para enviar os
                registros.
              </p>
              <p className="mt-2 text-sm text-foreground">
                <strong>Importante:</strong> tirar foto do QR Code e escanear em casa não funciona,
                pois o app valida sua posição via GPS no local.
              </p>
            </div>
          </section>

          {/* 5. Certificado */}
          <section id="certificado" className="space-y-3 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              5. Como funciona o Certificado em PDF
            </h2>
            <p className="leading-relaxed">
              Ao completar <strong>100% dos checkpoints</strong> com todos os check-ins sincronizados
              e localização GPS confirmada, o botão verde <strong>Resgatar Certificado</strong> é
              liberado na aba <strong>Início</strong>.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              <li>
                O arquivo PDF é salvo na pasta <strong>Download</strong> (Android) ou no app{" "}
                <strong>Arquivos</strong> (iPhone), e pode ser baixado novamente pela aba{" "}
                <strong>Perfil</strong>.
              </li>
              <li>
                Cada certificado traz seu nome completo, total de pontos, data de emissão, um código
                de verificação de 12 caracteres e um QR Code de autenticidade.
              </li>
            </ul>
          </section>

          {/* 6. Perfil e Suporte */}
          <section id="perfil" className="space-y-3 pt-2">
            <h2 className="border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
              6. Perfil, configurações e suporte
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Em <strong>Perfil &gt; Configurações</strong> você pode ativar o{" "}
              <strong>Modo Escuro</strong>, usar <strong>Forçar Sincronização</strong> ou excluir sua
              conta permanentemente em <strong>Excluir Minha Conta</strong> (veja também nossa{" "}
              <Link
                to="/politica-de-privacidade"
                className="font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4"
              >
                Política de Privacidade
              </Link>
              ).
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <HelpCircle className="size-4 text-primary" aria-hidden="true" />
                Dúvidas ou suporte:{" "}
                <a
                  href="mailto:crma@iis.org.br"
                  className="font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4"
                >
                  crma@iis.org.br
                </a>
              </span>
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <Smartphone className="size-4 text-primary" aria-hidden="true" />
                <Link
                  to="/googlemaps"
                  className="font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4"
                >
                  Ver mapas dos 9 trechos no Google Maps
                </Link>
              </span>
            </div>
          </section>
        </article>
      </main>

      <footer className="bg-forest text-forest-muted">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm">
          <p>Passaporte Ciclorota — Ciclo Rota da Mata Atlântica</p>
          <Link to="/" className="hover:text-signal">
            Voltar ao site
          </Link>
        </div>
      </footer>
    </div>
  );
}
