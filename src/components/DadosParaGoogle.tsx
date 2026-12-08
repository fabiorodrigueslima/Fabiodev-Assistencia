import { contato } from '../config/contato'
import { servicos } from '../dados/servicos'

// DADOS ESCONDIDOS PARA O GOOGLE E PARA AS IAs
// Este componente não aparece na tela.
// Ele cria um "cartão de visita" da empresa num formato que o Google,
// o ChatGPT, o Gemini e outras IAs entendem (schema.org).
//
// Ele diz: o nome do negócio, o que você conserta, onde atende e como falar com você.
// Tudo vem de src/config/contato.ts e src/dados/servicos.ts.
// Endereço completo NÃO é colocado (só a cidade e o bairro, se tiver).

const dados = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${contato.siteUrl}/#empresa`,
  name: contato.nomeDoSite,
  description:
    'Assistência técnica de celular, computador e notebook em São Sebastião - DF. Orçamento grátis pelo WhatsApp, busca na casa do cliente e garantia de 90 dias.',
  url: `${contato.siteUrl}/`,
  logo: `${contato.siteUrl}/logo.png`,
  image: `${contato.siteUrl}/og-imagem.jpg`,
  telephone: '+55-61-98172-6018',
  email: contato.email,
  founder: { '@type': 'Person', name: contato.nomeDoDono },
  address: {
    '@type': 'PostalAddress',
    ...(contato.bairro ? { streetAddress: contato.bairro } : {}),
    addressLocality: 'São Sebastião',
    addressRegion: 'DF',
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'City', name: 'São Sebastião, Distrito Federal' },
  sameAs: [contato.instagramLink],
  // Lista de serviços (vem de src/dados/servicos.ts)
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços de conserto',
    itemListElement: servicos.map((servico) => ({
      '@type': 'OfferCatalog',
      name: `Conserto de ${servico.titulo.toLowerCase()}`,
      itemListElement: servico.exemplos.map((exemplo) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${exemplo} (${servico.titulo.toLowerCase()})` },
      })),
    })),
  },
}

export function DadosParaGoogle() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }}
    />
  )
}
