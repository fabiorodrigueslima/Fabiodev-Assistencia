import { useEffect, useState } from 'react'
import { linkWhatsApp } from '../utils/whatsapp'
import { IconeWhatsApp } from './Icones'

// SEÇÃO 7 — BOTÃO FLUTUANTE DO WHATSAPP
// Fica sempre no canto de baixo, à direita, mesmo quando a pessoa rola a página.
// "fixed" = fica preso na tela | "z-50" = fica por cima de tudo
//
// Ele SOME quando o formulário aparece na tela,
// para não ficar por cima do botão "Enviar pelo WhatsApp" no celular.

export function BotaoWhatsApp() {
  const [escondido, setEscondido] = useState(false)

  useEffect(() => {
    const formulario = document.getElementById('orcamento')
    if (!formulario) return

    // IntersectionObserver = um "vigia" que avisa quando o formulário entra ou sai da tela
    const vigia = new IntersectionObserver(
      ([entrada]) => setEscondido(entrada.isIntersecting),
      { threshold: 0.15 },
    )
    vigia.observe(formulario)

    // Quando o botão sai da página, o vigia é desligado
    return () => vigia.disconnect()
  }, [])

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 transition duration-300 ${
        escondido ? 'pointer-events-none translate-y-24 opacity-0' : 'opacity-100'
      }`}
    >
      {/* Onda que sai do botão, para chamar atenção */}
      <span className="absolute inset-0 animate-pulso rounded-full bg-whats" aria-hidden="true" />

      <a
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
        aria-hidden={escondido}
        tabIndex={escondido ? -1 : 0}
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-whats text-white shadow-xl shadow-black/20 transition hover:scale-110 hover:bg-whats-escuro"
      >
        <IconeWhatsApp className="h-9 w-9" />
      </a>
    </div>
  )
}
