# FabioDev Assistência Técnica

Site de uma página (landing page) do meu serviço de **conserto de celular, computador e notebook** em **São Sebastião - DF**.

O cliente vê os serviços, assiste ao vídeo e pede o orçamento grátis direto pelo **WhatsApp**.

🌐 **Site no ar:** https://conserto.fabiorodriguesdev.com.br

---

## O que o site tem

- **Topo** com título, botão do WhatsApp e vídeo animado em destaque
- **Serviços**: cards de Celular, Computador e Notebook
- **Como funciona**: 3 passos (chama no WhatsApp → combina a entrega → recebe consertado)
- **Por que me escolher**: atendimento direto, orçamento grátis, busca na casa do cliente e garantia de 90 dias
- **Formulário** que abre o WhatsApp com a mensagem já escrita
- **Rodapé** com os contatos
- **Botão flutuante** do WhatsApp
- Animações ao rolar a página (respeitando quem desliga animações no aparelho)
- **Perguntas frequentes** (seção "Dúvidas")
- **SEO** (para o Google) e **GEO** (para IAs como ChatGPT, Gemini e Claude):
  - o site já sai em HTML pronto no `npm run build` (os robôs leem todo o texto sem precisar de JavaScript)
  - dados estruturados (schema.org) da empresa e das perguntas
  - `robots.txt`, `sitemap.xml` e `llms.txt` criados sozinhos no build
  - imagem de prévia para quando o link é compartilhado

O site **não tem backend** (parte do servidor) e **não guarda dados** de ninguém.

---

## Tecnologias

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (ferramenta que roda e monta o projeto)
- [Tailwind CSS](https://tailwindcss.com/) (estilos e cores)

---

## Como rodar no computador

Precisa ter o [Node.js](https://nodejs.org/) instalado.

1. Baixar as dependências (só na primeira vez):
   ```
   npm install
   ```
2. Ligar o site:
   ```
   npm run dev
   ```
3. Abrir no navegador o endereço que aparecer (normalmente `http://localhost:5173`).

Para desligar: **Ctrl + C** no terminal.

### Outros comandos

| Comando | O que faz |
|---|---|
| `npm run build` | Prepara o site para colocar na internet (cria a pasta `dist`) |
| `npm run preview` | Mostra o site já preparado, para conferir antes de publicar |
| `npm run lint` | Revisa o código procurando erros |

---

## Organização das pastas

```
public/
  logo.png              → logo da marca
  favicon.png           → ícone da aba do navegador
  video/conserto.mp4    → vídeo do topo
  video/capa.jpg        → imagem que aparece antes do vídeo carregar

scripts/
  prerender.js          → roda no final do build: HTML pronto + robots.txt, sitemap.xml e llms.txt

src/
  config/contato.ts     → endereço do site, WhatsApp, Instagram, e-mail, cidade, bairro e horário
  dados/servicos.ts     → lista de serviços (site, Google e IAs usam a mesma lista)
  dados/perguntas.ts    → perguntas frequentes (site, Google e IAs usam a mesma lista)
  utils/whatsapp.ts     → monta o link do WhatsApp com a mensagem
  main.tsx              → liga o React no navegador
  entry-server.tsx      → monta o HTML pronto durante o build
  index.css             → cores da marca e animações
  App.tsx               → junta todas as seções na ordem
  components/
    Topo.tsx            → seção 1 (menu, título e vídeo)
    VideoConserto.tsx   → vídeo do topo
    Servicos.tsx        → seção 2
    ComoFunciona.tsx    → seção 3
    PorQueMeEscolher.tsx→ seção 4
    Depoimentos.tsx     → DESLIGADO (para depoimentos reais no futuro)
    PerguntasFrequentes.tsx → seção de dúvidas
    Formulario.tsx      → seção 5
    Rodape.tsx          → seção 6
    BotaoWhatsApp.tsx   → seção 7 (botão flutuante)
    Revelar.tsx         → efeito de aparecer ao rolar a página
    Icones.tsx          → todos os ícones do site
    DadosParaGoogle.tsx → "cartão de visita" escondido para o Google e as IAs
```

---

## Como mudar as coisas mais comuns

| Quero mudar... | Arquivo |
|---|---|
| O endereço do site (domínio) | `src/config/contato.ts` (campo `siteUrl`) |
| Número do WhatsApp, Instagram ou e-mail | `src/config/contato.ts` |
| Bairro ou horário de atendimento | `src/config/contato.ts` (campos `bairro` e `horario`) |
| A lista de serviços | `src/dados/servicos.ts` |
| As perguntas frequentes | `src/dados/perguntas.ts` |
| As cores | `src/index.css` (parte `@theme`) |
| O título e a descrição do Google | `index.html` |
| O vídeo | troque o arquivo `public/video/conserto.mp4` (mesmo nome) |
| Ligar os depoimentos | siga as instruções dentro de `src/components/Depoimentos.tsx` |

---

## Contato

- **WhatsApp:** (61) 98172-6018
- **Instagram:** [@fabiodev.df](https://www.instagram.com/fabiodev.df/)
- **E-mail:** contato.fabiorodriguesdev@gmail.com

Feito por **Fábio Rodrigues** — FabioDev.
