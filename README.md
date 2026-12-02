# MooGe — landing page

Site do **MooGe** (painel web de gestão de rebanho + app de campo conectado à balança e ao
bastão leitor, com fila offline).

Landing page em **React 19 + TypeScript + Tailwind CSS v4**, construída sobre o design system
Material 3 do mock de referência (paleta verde `#17341d` + terracota `#805533`,
tipografia Hanken Grotesk / Inter / JetBrains Mono).

## Rodar

```bash
npm run dev
```

Abre em `http://localhost:5173`.

| Comando           | O que faz                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | servidor de desenvolvimento com HMR      |
| `npm run build`   | typecheck (`tsc -b`) + build de produção |
| `npm run preview` | serve o build de produção localmente     |
| `npm run lint`    | oxlint                                   |

## Marca, contato e textos

Nome (`MooGe`), tagline, descrição, e-mail (`mooge.tecnologia@gmail.com`), WhatsApp e redes sociais ficam em:

```
src/config/brand.ts
```

Todos os componentes leem desse arquivo. O `<title>` e as metatags ficam em `index.html`
(HTML estático, atualizado à mão). **Pendente:** razão social; redes sociais entram quando os perfis oficiais existirem.

## Imagens (logo, ícone do app e prints)

Os arquivos originais ficam na raiz do projeto (`Logo.png`, `Icone mooge logo2.png`,
`Painel dos animais.png`, `Dashboards e avisos.png`, `Barra lateral Completa.png`). As versões
usadas pelo site foram recortadas e otimizadas e são importadas por `src/config/assets.ts`:

| Arquivo                               | Uso                                                       |
| ------------------------------------- | --------------------------------------------------------- |
| `src/assets/brand/logo-{light,dark}`  | logo com frase, fundo transparente — rodapé               |
| `src/assets/brand/wordmark-{light,dark}` | logo sem a frase — navbar                            |
| `src/assets/brand/app-icon.png`       | ícone do app — hero e seção "App de campo"                |
| `src/assets/brand/mark.png`           | só o pino — barra de título das prints                    |
| `src/assets/screens/*.png`            | prints reais do painel — hero e seção "Plataforma"        |
| `src/assets/photos/pasto.jpg`         | foto de pasto — fundo da chamada final (contato)          |
| `public/favicon.ico`, `favicon-*.png`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` | favicons (abas, Safari/macOS, iPhone, atalhos) |
| `public/og-image.png` | prévia de compartilhamento |

A versão `dark` da logo troca o verde por creme para ler bem no tema escuro; o componente
`<Logo />` alterna entre as duas pela classe `.dark`. Para atualizar uma print, substitua o PNG em
`src/assets/screens` mantendo o nome (e ajuste `width`/`height` em `assets.ts` se mudar a proporção).

## Design system

Tudo vive em `src/index.css`, em três blocos:

1. **`:root` / `.dark`** — a paleta Material 3 em variáveis `--m3-*`. É o único lugar com
   valores hexadecimais. Para reajustar a cor da marca, mude aqui.
2. **`@theme inline`** — mapeia cada `--m3-*` para um token de cor do Tailwind, o que gera as
   classes `bg-primary`, `text-on-surface-variant`, `border-outline-variant` etc. Como o mapa é
   `inline`, as cores resolvem no elemento e o tema escuro funciona sem `dark:` espalhado pelo
   código.
3. **`@theme`** — tipografia, espaçamentos nomeados e animações.

Regras seguidas pelos componentes:

- Cor **sempre** por token semântico (`bg-primary`, `text-on-primary`). Nenhum hex cru nem cor
  nativa do Tailwind (`green-600`, `slate-100`) no JSX.
- Fundo base das seções é `bg-surface`, alternando com `bg-surface-container-low`.
- Faixas e cartões verdes grandes usam `bg-brand` / `text-on-brand` (e não `bg-primary`): no
  claro é exatamente o `primary` do mock; no escuro vira verde profundo, porque o `primary` do
  tema escuro é verde claro e ofuscaria uma faixa inteira.
- Tipografia sempre em par: `font-body-md text-body-md`, `font-display-lg text-display-xl`.
- Raios: `rounded-sm` (4px) em botões, `rounded-lg` (8px) em cards, `rounded-xl` (12px) em
  superfícies grandes, `rounded-full` em pílulas e avatares.
- Utilitários próprios: `glass-nav`, `grid-paper`, `animate-marquee`, `animate-float-slow`,
  `.reveal`. O `tonal-card` fica em `@layer components` de propósito — qualquer utilitário o
  sobrescreve (`border-primary-container`, `shadow-2xl`).

> **Ao criar um tamanho de fonte novo** (`--text-*` no `index.css`), acrescente o nome também
> na lista de `src/lib/cn.ts`. Sem isso o `tailwind-merge` confunde o tamanho com uma cor de
> texto e descarta uma das duas classes.

### Tema claro/escuro

A classe `.dark` no `<html>` é aplicada antes da primeira pintura por um script inline em
`index.html` (evita flash). O toggle da navbar usa `src/hooks/useTheme.ts` e persiste a escolha
em `localStorage`.

## Estrutura

```
src/
├─ App.tsx                    ordem das seções da página
├─ index.css                  design tokens + utilitários
├─ config/brand.ts            ← nome, contato, links de navegação e CTAs
├─ config/assets.ts           ← logo, ícone do app e prints do sistema
├─ assets/brand, assets/screens
├─ lib/cn.ts                  merge de classes (clsx + tailwind-merge)
├─ hooks/useTheme.ts
└─ components/
   ├─ ui/                     Button, Icon, Container, Reveal, SectionHeading, Logo, ScreenFrame
   ├─ layout/                 Navbar, Footer
   └─ sections/               Hero, ProductShowcase, AppCampo, Features, HowItWorks,
                              Pricing, Faq, FinalCta  (+ LogoCloud, Metrics,
                              Testimonials, fora da página por ora)
```

Ícones vêm do **Material Symbols Outlined** (mesma família do mock), carregado por fonte e
encapsulado em `<Icon name="monitor_heart" />`.

> **Trocou o favicon?** Suba o `?v=N` nos links de `index.html` (e no `site.webmanifest`). O Safari
> no macOS guarda favicons num cache próprio e só busca o novo quando a URL muda.

## Planos e login

- A seção **Planos** não mostra valores: é um cartão único de "Valor sob proposta" com o que está
  incluído e o botão "Solicitar proposta" (WhatsApp).
- O botão **Entrar** abre o painel web em `BRAND.appUrl` (`https://gestor.mooge.com.br`).
- A faixa "Empresas que já usam" (`LogoCloud`) está fora da página por enquanto; o componente
  continua no projeto para ser reativado em `App.tsx`.

## Conteúdo: só o que é real

O site só afirma o que o produto já faz: as telas são **prints reais** do painel e os textos
descrevem o que aparece nelas e no app de campo (balança, bastão leitor e fila offline). O app de
celular ainda não tem prints — a seção "App de campo" usa um diagrama do fluxo.

Ficam **fora da página** até haver dados reais (os componentes continuam em `sections/` e são
reativados em `App.tsx`):

| Seção | Arquivo | Volta quando houver |
| --- | --- | --- |
| Empresas que já usam | `LogoCloud.tsx` | parceiros com autorização de uso da marca |
| Resultados | `Metrics.tsx` | números medidos em clientes |
| Depoimentos | `Testimonials.tsx` | depoimentos reais e autorizados |

> Esses três arquivos ainda contêm o conteúdo de exemplo antigo — troque os dados antes de reativar.

Também foram retirados: valores e níveis de plano, prazos de implantação, SLA, integrações não
confirmadas, redes sociais, links para páginas que não existem e a newsletter sem backend.
