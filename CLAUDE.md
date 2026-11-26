# CLAUDE.md – Mares (Real Estate Landing Page)

Landing page de um imóvel (React + Vite + Tailwind). Repo: https://github.com/Pedro22-cpu/mares27 (branch `main`).
Nasceu como template duplicado de "Real Estate Landing Page" (Desktop) para criar páginas novas; esta pasta é o projeto do imóvel **Marés, Abrigada, Alenquer (T1 + T3)**.

Idioma de trabalho com o utilizador: **português (PT-PT)**.

## Comandos
- `pnpm install` / `pnpm dev` (Vite) / `pnpm build`
- Não existe `tsc`/lint configurado; `pnpm build` **não apanha erros de runtime** (ex.: imports em falta dão ecrã preto). Para validar, abrir no Chrome headless e procurar `Uncaught`:
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --enable-logging=stderr --virtual-time-budget=8000 --dump-dom http://localhost:PORT/`
  (ignorar o erro de `virtualhome360.pt` – é o iframe do virtual tour, já existia.)
- Âncoras (`#secao`) não fazem scroll em screenshots headless.

## Arquitetura – regra principal
**Todo o conteúdo editável vive em `src/site.config.ts`** (textos, preços, morada, links, contactos, redes sociais, imagens/vídeo, localização, rodapé). `src/app/App.tsx` só tem layout e lê de `site.*` / `images.*`.
- Imagens/vídeo: ficheiros em `src/assets/`, importados no topo do `site.config.ts`.
- Negrito em textos: `**assim**` (componente `Rich` no App.tsx). Só funciona onde o JSX usa `<Rich />`.
- Quebra de linha: `\n` na string, mas o elemento precisa de `whitespace-pre-line` (já aplicado ao `residence.text` e ao parágrafo do `residence.tagline/slogan`; **não** aplicado a outros textos – adicionar a classe se for preciso).
- Slogan da residência: se tiver `\n`, a 1.ª linha fica normal e o resto em itálico.
- Inglês = Google Translate automático (`AutomaticTranslation.tsx`). `src/locales/*.json` e `src/i18n.ts` **não são usados** – não editar.
- Fora do config: `index.html` (título do separador, meta og:*, ainda com dados da Portela e domínio Vercel antigo) e `public/` (favicon, `cover.jpg`).

## Estrutura da página (ordem em App.tsx)
Hero → Sobre Mim (01) → **A Residência (02)** → Investimento 2 (03: cartões "O Negócio" + "A Valorização") → Habitação Própria (04) → Habitação Própria 2 (05: O Negócio / A Valorização / A Qualidade) → Diferenciais (06) → Galeria (07) → Vídeo (08) → Virtual Tour (09) → Localização (10) → Contacto (11) → Footer.
Chaves do config correspondentes: `property`, `images`, `about`, `residence`, `investment`, `housing`, `amenities`, `gallery`, `video`, `virtualTour`, `location`, `contact`, `consultant`, `footer`.

## Estado atual (último push: commit 7e1fc07)
Feito nesta sessão: hero ajustado (emblema `rvpt.png` mais acima, título `translate-y-10`, subtítulo dourado `text-primary`), secção 02 passou a "A Residência", cartões de investimento (03) passaram a texto corrido (`investment.business` e `investment.valuation` são arrays de parágrafos).

## Pendente / conteúdo ainda do imóvel antigo (Portela)
- `investment.valuation` último parágrafo **cortado a meio da frase** ("Um imóvel que se adapta às várias") – pedir o fim ao utilizador.
- `property.priceInvestment/priceHousing`, `addressStreet/Highlight`, `listingInvestmentUrl/listingHousingUrl`, `specs`, `housing.*` (título, negócio, valorização com valores da Portela, qualidade), `amenities`, `about`, `location` (morada, locais, mapa), `virtualTour.url`, `contact.text`, `consultant`/`footer` ainda são do projeto original. Secção 02 usa `residence.*` (Mem Martins, 295.000 €, link `C0222-07447` a trocar) e é de **outro imóvel** – confirmar com o utilizador o que é de Marés.
- `index.html` e `public/` por atualizar.
- Textos alternativos (`alt`) de várias imagens ainda genéricos/antigos.

## Preferências do utilizador
- Quer tudo configurável num só ficheiro (`site.config.ts`).
- Pede alterações pequenas e visuais ("um bocadinho para cima/baixo"): ajustar em passos pequenos com classes Tailwind (`translate-y-*`) e dizer qual número mexer.
- Só fazer commit/push quando pedir. Commits terminam com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
