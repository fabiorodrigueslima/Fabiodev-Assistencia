// PERGUNTAS FREQUENTES
// Esta lista aparece:
//   1. na seção "Dúvidas" do site
//   2. nos dados escondidos que o Google lê (pode aparecer direto na pesquisa)
//   3. no arquivo llms.txt, que as IAs leem
//
// Por que isso ajuda? As pessoas perguntam no Google e nas IAs coisas como
// "quanto tempo demora para trocar a tela do celular?". Quando o seu site
// responde essas perguntas de forma clara, ele tem mais chance de aparecer.
//
// ⚠️ IMPORTANTE: só escreva respostas que são VERDADE para o seu serviço.

export type Pergunta = {
  pergunta: string
  resposta: string
}

export const perguntas: Pergunta[] = [
  {
    pergunta: 'Onde fica a assistência técnica FabioDev?',
    resposta:
      'Atendo em São Sebastião - DF. Você pode levar o aparelho até o meu local de atendimento ou eu busco na sua casa. O endereço é enviado pelo WhatsApp.',
  },
  {
    pergunta: 'O orçamento é grátis?',
    resposta:
      'Sim. Você me chama no WhatsApp, conta o problema e recebe o orçamento sem pagar nada. Você só decide se quer fazer o conserto depois de saber o valor.',
  },
  {
    pergunta: 'Vocês buscam o aparelho em casa?',
    resposta:
      'Sim. Se você não puder sair, eu vou até a sua casa buscar o aparelho. A busca é combinada pelo WhatsApp.',
  },
  {
    pergunta: 'Quais aparelhos vocês consertam?',
    resposta:
      'Celular, computador e notebook. Alguns exemplos: troca de tela, troca de bateria, conector de carga, formatação, limpeza interna, troca de teclado e aparelho lento ou travando.',
  },
  {
    pergunta: 'O conserto tem garantia?',
    resposta:
      'Sim. Todo serviço tem garantia de 90 dias. Se o problema que foi consertado voltar nesse tempo, é só me chamar.',
  },
  {
    // ⚠️ FABIO: confira se esta resposta está certa para você
    pergunta: 'Quanto tempo demora o conserto?',
    resposta:
      'Depende do problema e de precisar ou não comprar peça. Eu informo o prazo junto com o orçamento, antes de começar o conserto.',
  },
  {
    pergunta: 'Vou perder meus arquivos e fotos?',
    resposta:
      'Na troca de tela, bateria ou conector, normalmente não. Na formatação, os arquivos são apagados. Por isso, se puder, faça uma cópia (backup) antes. Se tiver dúvida, me pergunte no WhatsApp.',
  },
  {
    pergunta: 'Como peço um orçamento?',
    resposta:
      'Chame no WhatsApp (61) 98172-6018 ou preencha o formulário do site. Conte qual é o aparelho, o modelo e o problema. Se puder, mande uma foto.',
  },
]
