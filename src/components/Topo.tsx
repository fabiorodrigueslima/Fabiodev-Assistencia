import { useEffect, useState } from 'react'
import { contato } from '../config/contato'
import { linkWhatsApp } from '../utils/whatsapp'
import { IconeCheck, IconeWhatsApp } from './Icones'
import { VideoConserto } from './VideoConserto'

// SEÇÃO 1 — TOPO
// Tem 2 partes:
//   A) a barra de cima (fica presa no topo quando a pessoa rola a página)
//   B) a parte principal, com o título, o botão do WhatsApp e o VÍDEO

// Links do menu. O "#servicos" leva até a seção que tem id="servicos".
const linksDoMenu = [
  { texto: 'Serviços', link: '#servicos' },
  { texto: 'Como funciona', link: '#como-funciona' },
  { texto: 'Dúvidas', link: '#duvidas' },
  { texto: 'Orçamento', link: '#orcamento' },
]

// Pequenas vantagens que aparecem embaixo do botão
const vantagens = ['Orçamento grátis', 'Garantia de 90 dias', 'Busco na sua casa']

export function Topo() {
  // rolou = true quando a pessoa já desceu um pouco a página
  const [rolou, setRolou] = useState(false)
  // progresso = quanto da página já foi lido (de 0 a 1)
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    function aoRolar() {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setRolou(window.scrollY > 10)
      setProgresso(total > 0 ? window.scrollY / total : 0)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <>
      {/* ===== A) BARRA DE CIMA (fixa) ===== */}
      <nav
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          rolou ? 'bg-white/80 shadow-lg shadow-marinho/5 backdrop-blur-lg' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#topo" aria-label="Voltar para o início">
            <img src="/logo.png" alt="FabioDev - Fábio Rodrigues Dev" className="h-10 w-auto sm:h-11" />
          </a>

          {/* Menu: só aparece em telas maiores (computador). */}
          <div className="hidden items-center gap-8 md:flex">
            {linksDoMenu.map((item) => (
              <a
                key={item.link}
                href={item.link}
                className="group relative font-medium text-marinho/80 transition hover:text-azul"
              >
                {item.texto}
                {/* Linha que cresce embaixo do link quando passa o mouse */}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-ciano to-azul-escuro transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-marinho px-5 py-2.5 text-sm font-bold text-white transition hover:bg-azul-escuro"
            >
              <IconeWhatsApp className="h-4 w-4" />
              Orçamento grátis
            </a>
          </div>
        </div>

        {/* Barrinha que mostra quanto da página já foi lido */}
        <div
          className="h-0.5 origin-left bg-gradient-to-r from-ciano via-azul to-azul-escuro"
          style={{ transform: `scaleX(${progresso})` }}
          aria-hidden="true"
        />
      </nav>

      {/* ===== B) PARTE PRINCIPAL ===== */}
      <header id="topo" className="relative overflow-hidden bg-gradient-to-b from-azul-fundo via-white to-white">
        {/* Fundo decorativo: grade + manchas coloridas que se mexem */}
        <div className="fundo-grade absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-96 w-96 animate-bolha rounded-full bg-ciano/30 blur-3xl" aria-hidden="true" />
        <div
          className="absolute -left-32 top-40 h-96 w-96 animate-bolha rounded-full bg-azul-escuro/15 blur-3xl"
          style={{ animationDelay: '-9s' }}
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-24 md:grid-cols-2 md:pb-28 md:pt-36">
          {/* Lado do texto */}
          <div className="text-center md:text-left">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-azul-escuro shadow-sm ring-1 ring-azul/10">
              {/* Bolinha verde piscando = "estou atendendo" */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whats opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-whats" />
              </span>
              {contato.nomeDoSite}
            </p>

            {/* h1 = o título mais importante da página. O Google dá atenção especial a ele. */}
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-marinho md:text-5xl lg:text-[3.4rem]">
              Conserto de celular, computador e notebook em{' '}
              <span className="animate-degrade bg-gradient-to-r from-ciano via-azul-escuro to-ciano bg-[length:200%_auto] bg-clip-text text-transparent">
                São Sebastião - DF
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-marinho/75 md:mx-0">
              Seu aparelho com problema? Me chama no WhatsApp e receba o orçamento sem
              pagar nada. Você traz o aparelho até mim ou eu busco na sua casa.
            </p>

            {/* Botão principal, com brilho passando e onda em volta */}
            <div className="relative mt-9 inline-flex w-full sm:w-auto">
              <span className="absolute inset-0 animate-pulso-botao rounded-full bg-whats" aria-hidden="true" />
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-whats px-6 py-4 text-base font-bold text-white shadow-xl shadow-whats/30 transition hover:-translate-y-0.5 hover:bg-whats-escuro sm:w-auto sm:px-8 sm:text-lg"
              >
                <span className="absolute inset-y-0 left-0 w-1/3 animate-brilho bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
                <IconeWhatsApp className="relative h-6 w-6" />
                <span className="relative">Pedir orçamento no WhatsApp</span>
              </a>
            </div>

            {/* Vantagens */}
            <ul className="mt-7 flex flex-col items-center gap-2 text-sm font-medium text-marinho/80 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5 md:justify-start">
              {vantagens.map((texto) => (
                <li key={texto} className="flex items-center gap-1.5">
                  <IconeCheck className="h-4 w-4 text-azul" />
                  {texto}
                </li>
              ))}
            </ul>
          </div>

          {/* Lado do vídeo (no celular, aparece embaixo do botão) */}
          <div className="px-2 md:px-0">
            <VideoConserto />
          </div>
        </div>
      </header>
    </>
  )
}
