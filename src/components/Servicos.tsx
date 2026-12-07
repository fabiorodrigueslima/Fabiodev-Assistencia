import type { ReactNode } from 'react'
import { linkWhatsApp } from '../utils/whatsapp'
import { Revelar } from './Revelar'
import { IconeCelular, IconeCheck, IconeComputador, IconeNotebook, IconeWhatsApp } from './Icones'

// SEÇÃO 2 — SERVIÇOS
// Os 3 cards (Celular, Computador e Notebook).
// Para MUDAR um serviço: edite a lista "exemplos" do card.
// Para TIRAR um serviço que você não faz: apague a linha dele.

type Servico = {
  titulo: string
  icone: ReactNode
  exemplos: string[]
  mensagem: string // mensagem que já vai escrita no WhatsApp
}

const servicos: Servico[] = [
  {
    titulo: 'Celular',
    icone: <IconeCelular className="h-8 w-8" />,
    exemplos: [
      'Troca de tela',
      'Troca de bateria',
      'Conector de carga',
      'Celular lento ou travando',
      'Formatação e atualização',
    ],
    mensagem: 'Olá, Fabio! Vim pelo site e quero um orçamento para conserto de CELULAR.',
  },
  {
    titulo: 'Computador',
    icone: <IconeComputador className="h-8 w-8" />,
    exemplos: [
      'Formatação e instalação do Windows',
      'Limpeza interna',
      'Computador lento',
      'Instalação de programas',
      'Troca de peças (memória, SSD, fonte)',
    ],
    mensagem: 'Olá, Fabio! Vim pelo site e quero um orçamento para conserto de COMPUTADOR.',
  },
  {
    titulo: 'Notebook',
    icone: <IconeNotebook className="h-8 w-8" />,
    exemplos: [
      'Troca de tela',
      'Troca de teclado',
      'Troca de bateria',
      'Limpeza e troca de pasta térmica',
      'Formatação e notebook lento',
    ],
    mensagem: 'Olá, Fabio! Vim pelo site e quero um orçamento para conserto de NOTEBOOK.',
  },
]

export function Servicos() {
  return (
    // id="servicos" = o menu do topo usa esse nome para rolar até aqui
    <section id="servicos" className="scroll-mt-20 bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Título da seção */}
        <Revelar className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-wider text-azul">Serviços</p>
          <h2 className="mt-2 text-3xl font-extrabold text-marinho md:text-4xl">
            O que eu conserto
          </h2>
          <p className="mt-4 text-lg text-marinho/75">
            Escolha o seu aparelho e me chame no WhatsApp para um orçamento grátis.
          </p>
        </Revelar>

        {/* Os 3 cards. No celular ficam um embaixo do outro; no computador, lado a lado. */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {servicos.map((servico, i) => (
            // Cada card aparece um pouco depois do anterior (atraso)
            <Revelar key={servico.titulo} atraso={i * 150} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-azul-fundo bg-white p-7 shadow-lg shadow-azul/5 transition duration-300 hover:-translate-y-2 hover:border-azul/30 hover:shadow-2xl hover:shadow-azul/15">
              {/* Faixa colorida que aparece em cima do card quando passa o mouse */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-ciano to-azul-escuro transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              {/* Ícone com fundo colorido */}
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-ciano to-azul-escuro text-white shadow-lg shadow-azul/30 transition duration-300 group-hover:-rotate-6 group-hover:scale-110">
                {servico.icone}
              </span>

              <h3 className="mt-5 text-2xl font-bold text-marinho">{servico.titulo}</h3>

              {/* Lista de exemplos */}
              <ul className="mt-4 flex-1 space-y-2.5">
                {servico.exemplos.map((exemplo) => (
                  <li key={exemplo} className="flex items-start gap-2 text-marinho/80">
                    <IconeCheck className="mt-0.5 h-5 w-5 shrink-0 text-azul" />
                    {exemplo}
                  </li>
                ))}
              </ul>

              {/* Botão do card: abre o WhatsApp já dizendo qual aparelho */}
              <a
                href={linkWhatsApp(servico.mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border-2 border-whats px-5 py-3 font-bold text-whats-escuro transition hover:bg-whats hover:text-white"
              >
                <IconeWhatsApp className="h-5 w-5" />
                Pedir orçamento
              </a>
            </article>
            </Revelar>
          ))}
        </div>

        {/* Recado para quem não achou o problema na lista */}
        <p className="mt-10 text-center text-marinho/75">
          Não achou o seu problema na lista?{' '}
          <a
            href={linkWhatsApp('Olá, Fabio! Vim pelo site. Meu aparelho está com um problema e quero saber se você conserta.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-azul underline underline-offset-4 hover:text-azul-escuro"
          >
            Me chama no WhatsApp que eu vejo para você.
          </a>
        </p>
      </div>
    </section>
  )
}
