import type { ReactNode } from 'react'
import { Revelar } from './Revelar'
import { IconeCheck, IconeCombinar, IconeConversa } from './Icones'

// SEÇÃO 3 — COMO FUNCIONA
// Os 3 passos que o cliente segue para consertar o aparelho.

type Passo = {
  numero: number
  titulo: string
  texto: string
  icone: ReactNode
}

const passos: Passo[] = [
  {
    numero: 1,
    titulo: 'Chama no WhatsApp',
    texto: 'Conte qual é o aparelho e o que está acontecendo. Se puder, mande uma foto. O orçamento é grátis.',
    icone: <IconeConversa className="h-7 w-7" />,
  },
  {
    numero: 2,
    titulo: 'Combina a entrega',
    texto: 'Aprovou o orçamento? Você leva o aparelho até mim ou eu busco na sua casa. A gente combina tudo pelo WhatsApp.',
    icone: <IconeCombinar className="h-7 w-7" />,
  },
  {
    numero: 3,
    titulo: 'Recebe consertado',
    texto: 'Seu aparelho volta funcionando, com garantia de 90 dias no serviço.',
    icone: <IconeCheck className="h-7 w-7" />,
  },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-azul-fundo/60 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Título da seção */}
        <Revelar className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-wider text-azul">Como funciona</p>
          <h2 className="mt-2 text-3xl font-extrabold text-marinho md:text-4xl">
            Simples, em 3 passos
          </h2>
        </Revelar>

        {/* Os 3 passos. No celular: um embaixo do outro. No computador: lado a lado. */}
        <div className="relative mt-12">
        {/* Linha tracejada ligando os 3 passos (só no computador) */}
        <div className="absolute left-[16%] right-[16%] top-[3.4rem] hidden border-t-2 border-dashed border-azul/30 md:block" aria-hidden="true" />
        <ol className="relative grid gap-6 md:grid-cols-3">
          {passos.map((passo, i) => (
            <Revelar tag="li" key={passo.numero} atraso={i * 200} className="group relative rounded-3xl bg-white p-7 shadow-lg shadow-azul/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-azul/10">
              {/* Número grande do passo */}
              <span className="absolute right-6 top-4 text-6xl font-extrabold text-azul-fundo">
                {passo.numero}
              </span>

              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ciano to-azul-escuro text-white shadow-lg shadow-azul/30 transition duration-300 group-hover:scale-110">
                {passo.icone}
              </span>

              <h3 className="relative mt-5 text-xl font-bold text-marinho">
                {passo.numero}. {passo.titulo}
              </h3>
              <p className="relative mt-2 text-marinho/75">{passo.texto}</p>
            </Revelar>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
