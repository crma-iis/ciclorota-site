import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

const TITLE = "Política de Privacidade — Passaporte Ciclorota";
const DESCRIPTION =
  "Política de Privacidade do aplicativo Passaporte Ciclorota, em conformidade com a LGPD (Lei nº 13.709/2018) e as diretrizes da Google Play Store.";

export const Route = createFileRoute("/politica-de-privacidade")({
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
  component: PoliticaDePrivacidade,
});

function PoliticaDePrivacidade() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-signal bg-forest text-forest-foreground">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-90">
            <img src="/images/crma-seta.png" alt="Ciclo Rota da Mata Atlântica" className="h-7 w-auto" />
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
            Ciclorota da Mata Atlântica
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
            Política de Privacidade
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
              <strong>Última atualização:</strong> 21 de dezembro de 2026
            </div>
          </div>

          <div className="space-y-4 leading-relaxed text-foreground">
            <p>
              Esta Política de Privacidade descreve como o aplicativo{" "}
              <strong>Passaporte Ciclorota</strong> coleta, utiliza, armazena e protege os dados
              pessoais dos usuários, em conformidade com a Lei Geral de Proteção de Dados Pessoais
              (LGPD — Lei nº 13.709/2018) e com as diretrizes da Google Play Store.
            </p>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                1. Dados que coletamos
              </h2>

              <h3 className="mt-4 mb-2 text-base font-semibold">
                1.1. Dados fornecidos diretamente por você
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Dados de cadastro e autenticação:</strong> endereço de e-mail e senha
                  utilizados para criar e acessar sua conta.
                </li>
                <li>
                  <strong>Dados de perfil:</strong> nome completo (utilizado para identificação no
                  aplicativo e emissão do certificado de conclusão da rota) e foto de perfil (avatar),
                  caso você opte por enviá-la.
                </li>
              </ul>

              <h3 className="mt-4 mb-2 text-base font-semibold">
                1.2. Dados coletados durante o uso do aplicativo
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Localização (GPS):</strong> coletada apenas enquanto o aplicativo está em
                  uso, no momento da realização de um check-in em um checkpoint ou para exibir sua
                  posição no mapa da rota. As coordenadas são utilizadas para validar fisicamente a
                  proximidade ao ponto de controle (geofence).
                </li>
                <li>
                  <strong>Registros de check-in e progresso:</strong> identificação dos checkpoints
                  visitados, data e hora da leitura do QR Code e coordenadas do check-in, bem como
                  histórico de certificados emitidos.
                </li>
              </ul>

              <h3 className="mt-4 mb-2 text-base font-semibold">
                1.3. Armazenamento local no dispositivo
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Credenciais de sessão:</strong> armazenadas de forma segura no dispositivo
                  por meio de armazenamento criptografado (
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">SecureStore</code>).
                </li>
                <li>
                  <strong>Fila offline e cache:</strong> quando você escaneia um QR Code sem conexão
                  com a internet, o registro de check-in (incluindo identificador do checkpoint,
                  horário e localização) fica salvo temporariamente no dispositivo até ser
                  sincronizado com o servidor.
                </li>
              </ul>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                2. Permissões do dispositivo utilizadas
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Câmera:</strong> utilizada para escanear o QR Code dos checkpoints da
                  Ciclorota e, opcionalmente, capturar uma foto para o seu perfil. Não realizamos
                  gravações em segundo plano.
                </li>
                <li>
                  <strong>Fotos / Galeria:</strong> acessada exclusivamente quando você escolhe
                  selecionar uma imagem da galeria para definir ou alterar sua foto de perfil.
                </li>
                <li>
                  <strong>Localização precisa (GPS):</strong> utilizada para validar a presença
                  física nos checkpoints durante o check-in e auxiliar na visualização do mapa da
                  rota. Não rastreamos sua localização em segundo plano.
                </li>
              </ul>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                3. Finalidade do tratamento dos dados
              </h2>
              <p className="mb-2">Os dados coletados são utilizados exclusivamente para:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Autenticar sua conta e manter sua sessão ativa com segurança;</li>
                <li>Registrar e validar seus check-ins nos checkpoints da Ciclorota da Mata Atlântica;</li>
                <li>Exibir seu progresso na rota e gerar seu certificado digital de conclusão em PDF;</li>
                <li>Permitir a verificação pública da autenticidade dos certificados emitidos;</li>
                <li>Prevenir fraudes e uso indevido na validação de check-ins.</li>
              </ul>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                4. Compartilhamento de dados e serviços de terceiros
              </h2>
              <p className="mb-2">
                Não vendemos, alugamos ou comercializamos seus dados pessoais. Para o funcionamento
                técnico do aplicativo, utilizamos os seguintes provedores de infraestrutura:
              </p>
              <ul className="mb-3 list-disc space-y-2 pl-6">
                <li>
                  <strong>Supabase:</strong> utilizado para autenticação de usuários, banco de dados
                  e armazenamento de imagens de perfil e arquivos da plataforma.
                </li>
                <li>
                  <strong>Google Maps:</strong> utilizado para exibição de mapas interativos da rota
                  no aplicativo (sujeito também à Política de Privacidade do Google).
                </li>
              </ul>
              <p>
                Seus dados também podem ser acessados por administradores autorizados da Ciclorota
                da Mata Atlântica estritamente para fins operacionais, suporte ao usuário e
                validação/emissão de certificados.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                5. Segurança e retenção dos dados
              </h2>
              <p className="mb-3">
                Adotamos medidas técnicas e administrativas adequadas para proteger suas
                informações, incluindo comunicação criptografada (HTTPS), tokens de autenticação
                validados no servidor, controle de acesso baseado em perfis e armazenamento seguro
                de sessão no dispositivo.
              </p>
              <p>
                Seus dados permanecem armazenados enquanto sua conta estiver ativa ou pelo tempo
                necessário para cumprimento das finalidades descritas nesta política e obrigações
                legais aplicáveis.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                6. Seus direitos e exclusão da conta
              </h2>
              <p className="mb-3">
                Nos termos da LGPD, você tem direito a confirmar a existência de tratamento,
                acessar, corrigir ou solicitar a eliminação dos seus dados pessoais.
              </p>
              <div className="my-4 rounded-xl border border-signal/50 border-l-4 border-l-foreground bg-signal/15 px-5 py-4">
                <strong>Exclusão direta pelo aplicativo:</strong>
                <br />
                Você pode excluir sua conta e todos os seus dados a qualquer momento acessando{" "}
                <strong>Configurações &gt; Excluir Minha Conta</strong> dentro do aplicativo. Essa
                ação é permanente e remove seus dados de perfil, foto de avatar, histórico de
                check-ins, progresso e certificados associados dos nossos servidores.
              </div>
              <p>
                Você também pode remover apenas a sua foto de perfil ou editar seu nome diretamente
                na tela de perfil.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                7. Privacidade de crianças e adolescentes
              </h2>
              <p>
                O aplicativo não é direcionado a menores de 13 anos e não coleta intencionalmente
                dados pessoais de crianças sem o consentimento dos pais ou responsáveis legais.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                8. Alterações nesta Política de Privacidade
              </h2>
              <p>
                Esta Política de Privacidade poderá ser atualizada periodicamente para refletir
                melhorias no aplicativo ou mudanças legais. A data da última atualização estará
                sempre indicada no topo desta página.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="mb-3 border-b-2 border-signal pb-1.5 font-display text-2xl font-bold uppercase">
                9. Contato
              </h2>
              <p className="mb-2">
                Em caso de dúvidas, solicitações relacionadas aos seus dados pessoais ou suporte,
                entre em contato pelos canais oficiais da{" "}
                <strong>Ciclorota da Mata Atlântica</strong>:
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
          <Link to="/" className="hover:text-signal">
            Voltar ao site
          </Link>
        </div>
      </footer>
    </div>
  );
}
