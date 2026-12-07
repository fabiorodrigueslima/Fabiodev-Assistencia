// SEÇÃO EXTRA — DEPOIMENTOS DE CLIENTES
// ⚠️ ESTA SEÇÃO ESTÁ DESLIGADA. Ela não aparece no site ainda.
//
// Por quê? Porque NUNCA devemos inventar depoimentos.
// Depoimento falso engana o cliente e pode dar problema com a lei
// (Código de Defesa do Consumidor).
//
// ===== COMO LIGAR QUANDO VOCÊ TIVER DEPOIMENTOS REAIS =====
// 1. Peça para o cliente escrever uma frase sobre o conserto (pode ser pelo WhatsApp).
// 2. Peça AUTORIZAÇÃO para colocar o nome dele no site.
// 3. Coloque os depoimentos na lista "depoimentos" aqui embaixo.
// 4. Abra o arquivo src/App.tsx e tire as barras de comentário da linha:
//      {/* <Depoimentos /> */}   →   <Depoimentos />
//    E também da linha do import lá em cima.
// ===========================================================

type Depoimento = {
  nome: string      // ex.: 'Maria S.' (pode usar só a primeira letra do sobrenome)
  aparelho: string  // ex.: 'Troca de tela - Samsung A15'
  texto: string     // o que o cliente escreveu, do jeitinho que ele escreveu
}

// Coloque aqui os depoimentos REAIS. Exemplo de formato (apague as barras // para usar):
const depoimentos: Depoimento[] = [
  // {
  //   nome: 'Nome do cliente',
  //   aparelho: 'Qual serviço foi feito',
  //   texto: 'O que o cliente falou',
  // },
]

export function Depoimentos() {
  // Se a lista estiver vazia, a seção não aparece (segurança extra).
  if (depoimentos.length === 0) return null

  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-wider text-azul">Depoimentos</p>
          <h2 className="mt-2 text-3xl font-extrabold text-marinho md:text-4xl">
            O que os clientes dizem
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {depoimentos.map((d) => (
            <figure key={d.nome + d.aparelho} className="rounded-3xl bg-azul-fundo/60 p-7">
              <blockquote className="text-marinho/85">“{d.texto}”</blockquote>
              <figcaption className="mt-4">
                <p className="font-bold text-marinho">{d.nome}</p>
                <p className="text-sm text-marinho/60">{d.aparelho}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
