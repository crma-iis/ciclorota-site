import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";

const TITLE = "Exclusão de Conta — Passaporte Ciclorota";
const DESCRIPTION =
  "Saiba como solicitar a exclusão permanente da sua conta e dos seus dados pessoais no aplicativo Passaporte Ciclorota.";

const MAILTO_EXCLUSAO =
  "mailto:crma@iis.org.br?subject=Exclus%C3%A3o%20de%20Conta%20%E2%80%94%20Passaporte%20Ciclorota";
const MAILTO_EXCLUSAO_COM_CORPO =
  "mailto:crma@iis.org.br?subject=Exclus%C3%A3o%20de%20Conta%20%E2%80%94%20Passaporte%20Ciclorota&body=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20a%20exclus%C3%A3o%20permanente%20da%20minha%20conta%20e%20dos%20meus%20dados%20no%20aplicativo%20Passaporte%20Ciclorota.%0A%0AE-mail%20cadastrado%3A%20";

export const Route = createFileRoute("/exclusao-de-conta")({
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
  component: ExclusaoDeConta,
});

function ExclusaoDeConta() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-signal bg-forest text-forest-foreground">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90">
            <img
              src="/images/logo-1.png"
              alt="Ciclo Rota da Mata Atlântica"
              className="h-11 w-auto"
            />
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
            Ciclorota da Mata Atlântica
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
            Exclusão de Conta e Dados
          </h1>
          <p className="mt-2 text-base text-forest-muted">Aplicativo Passaporte Ciclorota</p>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto -mt-7 max-w-4xl px-4 pb-16 sm:px-6">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-md sm:p-11">
          <div className="mb-7 flex flex-wrap gap-x-6 gap-y-2 rounded-lg border-l-4 border-signal bg-signal/15 px-4 py-3.5 text-sm">
            <div>
              <strong>Aplicativo:</strong> Passaporte Ciclorota (
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                br.tur.ciclorotadamataatlantica.passaporte
              </code>
              )
            </div>
            <div>
              <strong>Desenvolvedor / Organização:</strong> Carlos R Nunes · Instituto Ilhabela
              Sustentável (IIS)
            </div>
          </div>

          <div className="space-y-4 leading-relaxed text-foreground">
            <p>
              Esta página explica como você pode solicitar a{" "}
              <strong>exclusão permanente da sua conta e dos seus dados pessoais</strong> no
              aplicativo <strong>Passaporte Ciclorota</strong>, tanto diretamente pelo aplicativo
              quanto pela web caso já tenha desinstalado o app.
            </p>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                1. Como solicitar a exclusão da conta
              </h2>

              <h3 className="mt-4 mb-2 text-base font-semibold">
                Opção A — Diretamente no aplicativo (exclusão imediata)
              </h3>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  Abra o aplicativo <strong>Passaporte Ciclorota</strong> no seu celular e faça
                  login.
                </li>
                <li>
                  Acesse a aba <strong>Perfil</strong> e toque em <strong>Configurações</strong>.
                </li>
                <li>
                  Toque em <strong>Excluir Minha Conta</strong> e confirme a operação.
                </li>
              </ol>

              <h3 className="mt-6 mb-2 text-base font-semibold">
                Opção B — Sem o aplicativo (solicitação por e-mail / web)
              </h3>
              <p className="mb-2">
                Caso não tenha mais o aplicativo instalado ou não consiga acessá-lo, envie uma
                solicitação para nossa equipe:
              </p>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  Envie um e-mail para{" "}
                  <a
                    href={MAILTO_EXCLUSAO}
                    className="font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:bg-signal/20"
                  >
                    crma@iis.org.br
                  </a>{" "}
                  (preferencialmente a partir do mesmo e-mail cadastrado no aplicativo).
                </li>
                <li>
                  Use o assunto <strong>"Exclusão de Conta — Passaporte Ciclorota"</strong> e
                  informe no corpo da mensagem o <strong>e-mail da conta</strong> que deseja excluir.
                </li>
                <li>
                  Nossa equipe confirmará a titularidade e concluirá a exclusão definitiva em até{" "}
                  <strong>5 dias úteis</strong>, enviando uma confirmação de conclusão para o seu
                  e-mail.
                </li>
              </ol>

              <div className="my-5 rounded-xl border border-signal/50 border-l-4 border-l-foreground bg-signal/15 px-5 py-4">
                <p className="mb-3 font-semibold">Solicitar exclusão por e-mail agora:</p>
                <a
                  href={MAILTO_EXCLUSAO_COM_CORPO}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-signal transition-opacity hover:opacity-90"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Enviar solicitação para crma@iis.org.br
                </a>
              </div>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                2. Dados que são excluídos e retenção
              </h2>

              <h3 className="mt-4 mb-2 text-base font-semibold">Dados excluídos permanentemente</h3>
              <p className="mb-2">
                Ao confirmar a exclusão da conta (pelo aplicativo ou via e-mail), os seguintes
                dados são removidos de forma definitiva dos nossos servidores:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Dados de autenticação:</strong> endereço de e-mail, senha/credenciais e
                  identificador da conta;
                </li>
                <li>
                  <strong>Dados de perfil:</strong> nome completo e foto de perfil (avatar);
                </li>
                <li>
                  <strong>Registros de atividade:</strong> histórico de check-ins nos checkpoints,
                  coordenadas GPS registradas nos check-ins, progresso na rota e certificados
                  vinculados à conta.
                </li>
              </ul>

              <h3 className="mt-6 mb-2 text-base font-semibold">
                Dados mantidos e período de retenção adicional
              </h3>
              <p>
                <strong>Nenhum dado pessoal é mantido</strong> após a conclusão da exclusão da conta
                (retenção adicional de <strong>0 dias</strong> para dados pessoais). Apenas
                registros técnicos anônimos de operação e segurança do servidor (sem vínculo com a
                sua identidade) podem permanecer temporariamente em logs de infraestrutura antes da
                rotação automática.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                3. Dúvidas e suporte
              </h2>
              <p className="mb-2">
                Para mais informações sobre o tratamento de dados pessoais, consulte nossa{" "}
                <Link
                  to="/politica-de-privacidade"
                  className="font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:bg-signal/20"
                >
                  Política de Privacidade
                </Link>{" "}
                ou entre em contato:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>E-mail de contato:</strong>{" "}
                  <a
                    href="mailto:crma@iis.org.br"
                    className="font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:bg-signal/20"
                  >
                    crma@iis.org.br
                  </a>
                </li>
                <li>
                  <strong>Site oficial:</strong>{" "}
                  <a
                    href="https://www.ciclorotadamataatlantica.tur.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:bg-signal/20"
                  >
                    https://www.ciclorotadamataatlantica.tur.br/
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>

      <footer className="bg-forest text-forest-muted">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm">
          <p>Passaporte Ciclorota — Ciclorota da Mata Atlântica</p>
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
