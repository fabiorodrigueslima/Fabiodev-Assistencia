import type { ReactNode } from 'react'
import { linkWhatsApp } from '../utils/whatsapp'
import { Revelar } from './Revelar'
import { IconeCasa, IconeEscudo, IconeEtiqueta, IconePessoa, IconeWhatsApp } from './Icones'

// SEÇÃO 4 — POR QUE ME ESCOLHER
// As 3 vantagens de fazer o conserto com você.
// IMPORTANTE: só coloque aqui coisas que são verdade e que você consegue cumprir.

type Motivo = {
  titulo: string
  texto: string
  icone: ReactNode
}

const motivos: Motivo[] = [
  {
    titulo: 'Atendimento direto comigo',
    texto: 'Você fala com quem vai consertar o seu aparelho. Sem atendente no meio, e seu aparelho não passa de mão em mão.',
    icone: <IconePessoa className="h-7 w-7" />,
  },
  {
    titulo: 'Orçamento grátis',
    texto: 'Você fica sabendo o valor antes de qualquer coisa e decide se quer fazer o conserto.',
    icone: <IconeEtiqueta className="h-7 w-7" />,
  },
  {
    titulo: 'Eu busco na sua casa',
    texto: 'Não pode sair? Eu vou até você buscar o aparelho. Ou, se preferir, você mesmo traz até mim.',
    icone: <IconeCasa className="h-7 w-7" />,
  },
  {
    titulo: 'Garantia de 90 dias',
    texto: 'Todo serviço tem 90 dias de garantia. Se o problema consertado voltar nesse tempo, é só me chamar.',
    icone: <IconeEscudo className="h-7 w-7" />,
  },
]

export function PorQueMeEscolher() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-marinho via-azul-escuro to-azul px-4 py-16 text-white md:py-24">
      {/* Fundo decorativo: manchas de luz que se mexem */}
      <div className="absolute -left-20 top-10 h-80 w-80 animate-bolha rounded-full bg-ciano/25 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 animate-bolha rounded-full bg-azul/30 blur-3xl" style={{ animationDelay: '-7s' }} aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        {/* Título da seção */}
        <Revelar className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-wider text-ciano">Por que me escolher</p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Conserto com confiança
          </h2>
        </Revelar>

        {/* Os 3 motivos */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {motivos.map((motivo, i) => (
            <Revelar key={motivo.titulo} atraso={i * 120} className="group h-full rounded-3xl bg-white/10 p-7 ring-1 ring-white/15 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white/15 hover:ring-ciano/50">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-azul-escuro transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                {motivo.icone}
              </span>
              <h3 className="mt-5 text-xl font-bold">{motivo.titulo}</h3>
              <p className="mt-2 text-white/80">{motivo.texto}</p>
            </Revelar>
          ))}
        </div>

        {/* Botão para chamar no WhatsApp */}
        <div className="mt-12 text-center">
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-whats px-6 py-4 text-base font-bold text-white shadow-lg shadow-black/20 transition hover:bg-whats-escuro sm:w-auto sm:px-8 sm:text-lg"
          >
            <IconeWhatsApp className="h-6 w-6" />
            Pedir orçamento grátis
          </a>
        </div>
      </div>
    </section>
  )
}
