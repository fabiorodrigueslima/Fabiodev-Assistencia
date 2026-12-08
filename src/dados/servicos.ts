// LISTA DE SERVIÇOS
// Esta lista é usada em 3 lugares:
//   1. nos cards da seção "Serviços" do site
//   2. nos dados escondidos que o Google lê
//   3. no arquivo llms.txt, que as IAs (ChatGPT, Gemini, Claude...) leem
//
// Para MUDAR um serviço: edite a lista "exemplos".
// Para TIRAR um serviço que você não faz: apague a linha dele.

export type Servico = {
  chave: 'celular' | 'computador' | 'notebook' // usado para escolher o ícone
  titulo: string
  exemplos: string[]
  mensagem: string // mensagem que já vai escrita no WhatsApp
}

export const servicos: Servico[] = [
  {
    chave: 'celular',
    titulo: 'Celular',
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
    chave: 'computador',
    titulo: 'Computador',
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
    chave: 'notebook',
    titulo: 'Notebook',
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
