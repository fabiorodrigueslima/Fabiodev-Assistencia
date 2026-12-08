import { useEffect, useRef, useState } from 'react'
import { IconeCheck, IconeEscudo, IconePause, IconePlay } from './Icones'

// VÍDEO EM DESTAQUE (fica no Topo do site)
// O vídeo toca sozinho, sem som e em repetição.
// O arquivo fica em: public/video/conserto.mp4
// A imagem que aparece antes do vídeo carregar fica em: public/video/capa.jpg
//
// Para TROCAR o vídeo por outro (ex.: um vídeo seu consertando):
// salve o novo arquivo com o mesmo nome "conserto.mp4" na pasta public/video.

export function VideoConserto() {
  const videoRef = useRef<HTMLVideoElement>(null)
  // tocando = o vídeo está rodando? (muda sozinho quando o vídeo toca ou pausa)
  const [tocando, setTocando] = useState(true)

  // Quando o site abre: liga o vídeo (sem som).
  // Precisamos fazer isso aqui porque o React às vezes não deixa o vídeo
  // começar sozinho. Os navegadores só deixam tocar sozinho se estiver SEM SOM.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Se a pessoa desligou animações no aparelho, o vídeo fica parado
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }

    video.muted = true
    video.play().catch(() => setTocando(false)) // se o navegador bloquear, o botão mostra "tocar"
  }, [])

  // Botão de pausar e continuar
  function alternar() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => setTocando(false))
    } else {
      video.pause()
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Brilho colorido atrás do vídeo */}
      <div
        className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-ciano via-azul to-azul-escuro opacity-40 blur-2xl"
        aria-hidden="true"
      />

      {/* Moldura do vídeo */}
      <div className="relative overflow-hidden rounded-3xl bg-marinho p-1.5 shadow-2xl shadow-azul-escuro/30 ring-1 ring-white/20">
        <video
          ref={videoRef}
          className="aspect-video w-full rounded-[1.25rem] object-cover"
          src="/video/conserto.mp4"
          poster="/video/capa.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Vídeo mostrando o conserto de celular, notebook e computador"
          // Quando o vídeo toca ou pausa, o botão muda sozinho
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
        />

        {/* Botão de pausar */}
        <button
          type="button"
          onClick={alternar}
          aria-label={tocando ? 'Pausar vídeo' : 'Tocar vídeo'}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/30"
        >
          {tocando ? <IconePause className="h-4 w-4" /> : <IconePlay className="h-4 w-4" />}
        </button>
      </div>

      {/* Selos flutuando em volta do vídeo */}
      <div className="absolute -left-3 -top-5 hidden animate-flutuar items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-whats/15 text-whats-escuro">
          <IconeCheck className="h-4 w-4" />
        </span>
        <span className="text-sm font-bold text-marinho">Orçamento grátis</span>
      </div>
      <div
        className="absolute -bottom-6 -left-4 hidden animate-flutuar items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:flex"
        style={{ animationDelay: '-3s' }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-azul-fundo text-azul">
          <IconeEscudo className="h-4 w-4" />
        </span>
        <span className="text-sm font-bold text-marinho">Garantia de 90 dias</span>
      </div>
    </div>
  )
}
