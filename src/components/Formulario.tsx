import { useState, type FormEvent } from 'react'
import { linkWhatsApp } from '../utils/whatsapp'
import { IconeWhatsApp } from './Icones'
import { Revelar } from './Revelar'

// SEÇÃO 5 — FORMULÁRIO DE ORÇAMENTO
// O cliente preenche os campos e clica no botão.
// O site NÃO guarda nada (não tem backend).
// Ele só monta uma mensagem e abre o WhatsApp com ela já escrita.

// Opções da caixinha "Aparelho"
const aparelhos = ['Celular', 'Computador', 'Notebook', 'Outro']

export function Formulario() {
  // useState = "memória" do formulário. Guarda o que o cliente digitou.
  const [nome, setNome] = useState('')
  const [aparelho, setAparelho] = useState('')
  const [modelo, setModelo] = useState('')
  const [problema, setProblema] = useState('')

  // Esta função roda quando o cliente clica em "Enviar pelo WhatsApp"
  function enviar(evento: FormEvent<HTMLFormElement>) {
    // Impede a página de recarregar (é o que o formulário faria sozinho)
    evento.preventDefault()

    // Monta a mensagem. "\n" = pular linha. "*texto*" = negrito no WhatsApp.
    const mensagem =
      `Olá, Fabio! Vim pelo site e quero um orçamento.\n\n` +
      `*Nome:* ${nome.trim()}\n` +
      `*Aparelho:* ${aparelho}\n` +
      `*Modelo:* ${modelo.trim()}\n` +
      `*Problema:* ${problema.trim()}`

    // Abre o WhatsApp numa nova aba (no celular, abre o aplicativo)
    window.open(linkWhatsApp(mensagem), '_blank', 'noopener,noreferrer')
  }

  // Estilo que se repete em todos os campos
  const estiloCampo =
    'mt-2 block w-full rounded-xl border border-marinho/15 bg-white px-4 py-3 text-base text-marinho placeholder:text-marinho/40 focus:border-azul focus:outline-none focus:ring-4 focus:ring-azul/15'

  return (
    <section id="orcamento" className="scroll-mt-20 bg-white px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-5">
        {/* Lado do texto */}
        <Revelar className="text-center md:col-span-2 md:pt-6 md:text-left">
          <p className="font-semibold uppercase tracking-wider text-azul">Orçamento grátis</p>
          <h2 className="mt-2 text-3xl font-extrabold text-marinho md:text-4xl">
            Conte o que aconteceu
          </h2>
          <p className="mt-4 text-lg text-marinho/75">
            Preencha os campos e clique no botão. O WhatsApp vai abrir com a sua mensagem
            pronta, é só enviar.
          </p>
          <p className="mt-4 text-sm text-marinho/60">
            Seus dados não ficam guardados no site. Eles vão direto para a conversa no WhatsApp.
          </p>
        </Revelar>

        {/* Formulário */}
        <Revelar atraso={150} className="md:col-span-3">
        <form
          onSubmit={enviar}
          className="rounded-3xl border border-azul-fundo bg-azul-fundo/40 p-6 shadow-xl shadow-azul/10 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Nome */}
            <div className="sm:col-span-2">
              <label htmlFor="nome" className="font-semibold text-marinho">Seu nome</label>
              <input
                id="nome"
                type="text"
                required
                autoComplete="name"
                placeholder="Ex.: Maria"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className={estiloCampo}
              />
            </div>

            {/* Aparelho */}
            <div>
              <label htmlFor="aparelho" className="font-semibold text-marinho">Aparelho</label>
              <select
                id="aparelho"
                required
                value={aparelho}
                onChange={(e) => setAparelho(e.target.value)}
                className={estiloCampo}
              >
                <option value="" disabled>Escolha...</option>
                {aparelhos.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* Modelo */}
            <div>
              <label htmlFor="modelo" className="font-semibold text-marinho">Marca e modelo</label>
              <input
                id="modelo"
                type="text"
                required
                placeholder="Ex.: Samsung A15"
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
                className={estiloCampo}
              />
            </div>

            {/* Problema */}
            <div className="sm:col-span-2">
              <label htmlFor="problema" className="font-semibold text-marinho">Qual é o problema?</label>
              <textarea
                id="problema"
                required
                rows={4}
                placeholder="Ex.: A tela quebrou e o toque não funciona."
                value={problema}
                onChange={(e) => setProblema(e.target.value)}
                className={`${estiloCampo} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-whats px-6 py-4 text-base font-bold text-white shadow-lg shadow-whats/30 transition hover:bg-whats-escuro sm:text-lg"
          >
            <IconeWhatsApp className="h-6 w-6" />
            Enviar pelo WhatsApp
          </button>
        </form>
        </Revelar>
      </div>
    </section>
  )
}
