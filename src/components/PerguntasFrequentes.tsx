import { perguntas } from '../dados/perguntas'
import { linkWhatsApp } from '../utils/whatsapp'
import { Revelar } from './Revelar'

// SEÇÃO EXTRA — PERGUNTAS FREQUENTES (DÚVIDAS)
// As perguntas e respostas ficam em: src/dados/perguntas.ts
//
// Cada pergunta abre e fecha quando a pessoa clica (tag <details> do HTML).
// Funciona até sem JavaScript, o que é bom para o Google e para as IAs.

// "Cartão escondido" para o Google: diz que esta parte é uma lista de perguntas.
// schema.org = um "dicionário" que o Google e as IAs entendem.
const dadosParaGoogle = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: perguntas.map((item) => ({
    '@type': 'Question',
    name: item.pergunta,
    acceptedAnswer: { '@type': 'Answer', text: item.resposta },
  })),
}

export function PerguntasFrequentes() {
  return (
    <section id="duvidas" className="scroll-mt-20 bg-azul-fundo/50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Título da seção */}
        <Revelar className="text-center">
          <p className="font-semibold uppercase tracking-wider text-azul">Dúvidas</p>
          <h2 className="mt-2 text-3xl font-extrabold text-marinho md:text-4xl">
            Perguntas frequentes
          </h2>
        </Revelar>

        {/* Lista de perguntas */}
        <div className="mt-10 space-y-3">
          {perguntas.map((item, i) => (
            <Revelar key={item.pergunta} atraso={i * 60}>
              <details className="group rounded-2xl bg-white shadow-sm ring-1 ring-azul/10 transition open:shadow-lg open:ring-azul/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-bold text-marinho [&::-webkit-details-marker]:hidden">
                  {/* h3 ajuda o Google a entender que isso é uma pergunta */}
                  <h3 className="text-base md:text-lg">{item.pergunta}</h3>
                  {/* Sinal de "+" que vira "x" quando abre */}
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-azul-fundo text-xl leading-none text-azul transition duration-300 group-open:rotate-45 group-open:bg-azul group-open:text-white"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-marinho/75">{item.resposta}</p>
              </details>
            </Revelar>
          ))}
        </div>

        <p className="mt-8 text-center text-marinho/75">
          Ficou com outra dúvida?{' '}
          <a
            href={linkWhatsApp('Olá, Fabio! Vim pelo site e tenho uma dúvida.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-azul underline underline-offset-4 hover:text-azul-escuro"
          >
            Me pergunte no WhatsApp.
          </a>
        </p>
      </div>

      {/* Dados escondidos para o Google e as IAs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosParaGoogle) }}
      />
    </section>
  )
}
