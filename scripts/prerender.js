// PRÉ-RENDERIZAÇÃO + ARQUIVOS PARA O GOOGLE E AS IAs
// Este arquivo roda sozinho no final do "npm run build". Você não precisa rodar ele.
//
// O que ele faz:
//   1. Coloca todos os textos do site dentro do index.html (HTML pronto)
//   2. Troca __SITE_URL__ no index.html pelo endereço do site (src/config/contato.ts)
//   3. Cria o robots.txt  → diz aos robôs o que eles podem ler
//   4. Cria o sitemap.xml → "mapa" do site para o Google
//   5. Cria o llms.txt    → resumo do negócio para as IAs (ChatGPT, Claude, Gemini...)

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const pastaDist = path.resolve('dist')
const pastaSsr = path.resolve('dist-ssr')

// Carrega o site "montado para o computador" (criado pelo vite build --ssr)
const modulo = await import(pathToFileURL(path.join(pastaSsr, 'entry-server.js')).href)
const { render, contato, servicos, perguntas } = modulo

const site = contato.siteUrl.replace(/\/+$/, '') // tira a barra do final, se tiver

if (site.includes('SEU-DOMINIO')) {
  console.warn('\n⚠️  ATENÇÃO: troque o "siteUrl" em src/config/contato.ts pelo seu domínio de verdade.\n')
}

// ===== 1 e 2. index.html com o HTML pronto =====
const caminhoIndex = path.join(pastaDist, 'index.html')
let html = fs.readFileSync(caminhoIndex, 'utf-8')
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
html = html.replaceAll('__SITE_URL__', site)
fs.writeFileSync(caminhoIndex, html)

// ===== 3. robots.txt =====
// "Allow: /" = pode ler tudo. Deixamos as IAs lerem de propósito (é o GEO).
const robos = ['*', 'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended']
const robotsTxt =
  robos.map((nome) => `User-agent: ${nome}\nAllow: /\n`).join('\n') +
  `\nSitemap: ${site}/sitemap.xml\n`
fs.writeFileSync(path.join(pastaDist, 'robots.txt'), robotsTxt)

// ===== 4. sitemap.xml =====
const hoje = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${hoje}</lastmod>
  </url>
</urlset>
`
fs.writeFileSync(path.join(pastaDist, 'sitemap.xml'), sitemap)

// ===== 5. llms.txt =====
// Um resumo em texto simples, do jeito que as IAs gostam de ler.
const local = contato.bairro ? `${contato.bairro}, ${contato.cidade}` : contato.cidade
const linhas = [
  `# ${contato.nomeDoSite}`,
  '',
  `> Assistência técnica de celular, computador e notebook em ${local}. Atendimento direto com o técnico ${contato.nomeDoDono}, orçamento grátis pelo WhatsApp, busca do aparelho na casa do cliente e garantia de 90 dias no serviço.`,
  '',
  '## Contato',
  `- WhatsApp: ${contato.whatsappTexto} (https://wa.me/${contato.whatsappNumero})`,
  `- Instagram: ${contato.instagram} (${contato.instagramLink})`,
  `- E-mail: ${contato.email}`,
  `- Site: ${site}/`,
  `- Local: ${local}. O cliente leva o aparelho até o local de atendimento ou o técnico busca na casa do cliente. O endereço é enviado pelo WhatsApp.`,
  ...(contato.horario ? [`- Horário: ${contato.horario}`] : []),
  '',
  '## Serviços',
  ...servicos.map((s) => `- ${s.titulo}: ${s.exemplos.join(', ')}`),
  '',
  '## Perguntas frequentes',
  ...perguntas.flatMap((p) => [`### ${p.pergunta}`, p.resposta, '']),
]
fs.writeFileSync(path.join(pastaDist, 'llms.txt'), linhas.join('\n'))

// Apaga a pasta temporária
fs.rmSync(pastaSsr, { recursive: true, force: true })

console.log('✓ Site pré-renderizado + robots.txt, sitemap.xml e llms.txt criados')
