import { contato } from '../config/contato'
import { linkWhatsApp } from '../utils/whatsapp'
import { IconeCasa, IconeEmail, IconeInstagram, IconeLocal, IconeRelogio, IconeWhatsApp } from './Icones'

// SEÇÃO 6 — RODAPÉ
// A última parte do site, com os contatos.

export function Rodape() {
  // Pega o ano atual sozinho (não precisa trocar todo ano)
  const ano = new Date().getFullYear()

  return (
    // pb-28 = espaço extra embaixo para o botão flutuante não cobrir o texto
    <footer className="bg-marinho px-4 pb-28 pt-14 text-white md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {/* Coluna 1: logo e frase */}
        <div>
          {/* Fundo branco atrás da logo, porque o texto dela é escuro */}
          <span className="inline-block rounded-2xl bg-white px-4 py-2">
            <img src="/logo.png" alt="FabioDev - Fábio Rodrigues Dev" className="h-10 w-auto" />
          </span>
          <p className="mt-4 font-semibold">{contato.nomeDoSite}</p>
          <p className="mt-1 text-white/70">
            Conserto de celular, computador e notebook.
          </p>
        </div>

        {/* Coluna 2: contatos */}
        <div>
          <h2 className="text-lg font-bold">Contato</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/85 transition hover:text-ciano">
                <IconeWhatsApp className="h-5 w-5 shrink-0" />
                {contato.whatsappTexto}
              </a>
            </li>
            <li>
              <a href={contato.instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/85 transition hover:text-ciano">
                <IconeInstagram className="h-5 w-5 shrink-0" />
                {contato.instagram}
              </a>
            </li>
            <li>
              {/* mailto: = abre o aplicativo de e-mail da pessoa */}
              <a href={`mailto:${contato.email}`} className="flex items-center gap-3 break-all text-white/85 transition hover:text-ciano">
                <IconeEmail className="h-5 w-5 shrink-0" />
                {contato.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 3: onde atende */}
        <div>
          <h2 className="text-lg font-bold">Atendimento</h2>
          <p className="mt-4 flex items-start gap-3 text-white/85">
            <IconeLocal className="mt-0.5 h-5 w-5 shrink-0" />
            {/* Se o bairro estiver preenchido em contato.ts, ele aparece aqui */}
            Atendimento em {contato.bairro ? `${contato.bairro}, ` : ''}{contato.cidade}
          </p>

          {/* O horário só aparece se estiver preenchido em contato.ts */}
          {contato.horario && (
            <p className="mt-3 flex items-start gap-3 text-white/85">
              <IconeRelogio className="mt-0.5 h-5 w-5 shrink-0" />
              {contato.horario}
            </p>
          )}

          <p className="mt-3 flex items-start gap-3 text-white/85">
            <IconeCasa className="mt-0.5 h-5 w-5 shrink-0" />
            Você traz o aparelho até mim ou eu busco na sua casa.
          </p>
          <p className="mt-3 text-sm text-white/60">
            O endereço e a busca são combinados pelo WhatsApp.
          </p>
        </div>
      </div>

      {/* Linha final */}
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-sm text-white/50">
        © {ano} {contato.nomeDoSite}. Todos os direitos reservados.
      </div>
    </footer>
  )
}
