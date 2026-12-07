import { useEffect, useState, type ReactNode } from 'react'

// REVELAR AO ROLAR
// Coloque qualquer coisa dentro de <Revelar> e ela vai "aparecer"
// subindo devagar quando a pessoa rolar a página até ela.
//
// Exemplo:
//   <Revelar atraso={200}>
//     <h2>Título</h2>
//   </Revelar>
//
// atraso = quanto tempo esperar antes de aparecer (em milissegundos).
// 1000 milissegundos = 1 segundo. Serve para os cards aparecerem um depois do outro.
//
// tag = qual "caixa" do HTML usar. Normalmente é 'div'.
// Use 'li' quando estiver dentro de uma lista (<ul> ou <ol>).

type Props = {
  children: ReactNode
  atraso?: number
  className?: string
  tag?: 'div' | 'li'
}

export function Revelar({ children, atraso = 0, className = '', tag = 'div' }: Props) {
  // Guarda o elemento da tela que vamos vigiar
  const [elemento, setElemento] = useState<HTMLElement | null>(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    if (!elemento) return

    // "Vigia" que avisa quando o elemento aparece na tela
    const vigia = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          vigia.disconnect() // depois que apareceu, não precisa vigiar mais
        }
      },
      { threshold: 0.15 },
    )
    vigia.observe(elemento)
    return () => vigia.disconnect()
  }, [elemento])

  const classes = `revelar ${visivel ? 'visivel' : ''} ${className}`
  const estilo = { transitionDelay: `${atraso}ms` }

  if (tag === 'li') {
    return (
      <li ref={setElemento} className={classes} style={estilo}>
        {children}
      </li>
    )
  }
  return (
    <div ref={setElemento} className={classes} style={estilo}>
      {children}
    </div>
  )
}
