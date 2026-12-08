import { BotaoWhatsApp } from './components/BotaoWhatsApp'
import { ComoFunciona } from './components/ComoFunciona'
import { DadosParaGoogle } from './components/DadosParaGoogle'
// import { Depoimentos } from './components/Depoimentos'  ← tire as barras // quando tiver depoimentos reais
import { Formulario } from './components/Formulario'
import { PerguntasFrequentes } from './components/PerguntasFrequentes'
import { PorQueMeEscolher } from './components/PorQueMeEscolher'
import { Rodape } from './components/Rodape'
import { Servicos } from './components/Servicos'
import { Topo } from './components/Topo'

// App.tsx = o arquivo que junta todas as seções do site, em ordem.
// Cada seção fica num arquivo separado, dentro da pasta "components".
// Para mudar a ORDEM das seções, é só mudar a ordem das linhas aqui.

function App() {
  return (
    <>
      <Topo />

      <main>
        <Servicos />
        <ComoFunciona />
        <PorQueMeEscolher />

        {/* DEPOIMENTOS: desligado. Veja as instruções em src/components/Depoimentos.tsx */}
        {/* <Depoimentos /> */}

        <PerguntasFrequentes />
        <Formulario />
      </main>

      <Rodape />

      <BotaoWhatsApp />

      {/* Não aparece na tela: é o "cartão de visita" para o Google e as IAs */}
      <DadosParaGoogle />
    </>
  )
}

export default App
