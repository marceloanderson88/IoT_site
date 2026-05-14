# Curso de Eletrônica Prática com IoT — Landing Page

Landing page de alta conversão para venda de um curso online de **eletrônica básica, soldagem, microcontroladores (Arduino/ESP32) e IoT**, construída com **Next.js 14**, **TypeScript** e **Tailwind CSS**.

Pronta para deploy zero-config na **Vercel**.

---

## ✨ Features

- ⚡ Next.js 14 (App Router) + React 18 + TypeScript
- 🎨 Tailwind CSS com paleta tecnológica customizada (azul elétrico + verde signal)
- 🔤 Tipografia: Bricolage Grotesque (display) + Plus Jakarta Sans (corpo) + JetBrains Mono (acentos)
- 📱 Totalmente responsivo (mobile-first)
- 🔍 SEO otimizado: metadata, Open Graph, Twitter Cards
- ♿ Acessível: navegação por teclado, ARIA labels, `prefers-reduced-motion`
- 🚀 Performance: fontes via `next/font`, sem imagens externas, animações CSS-only
- 🧩 17 seções modulares e 100% editáveis em arquivos isolados

## 📋 Seções

1. **Header** com nav âncora e CTA
2. **Hero** com headline, bullets, dashboard mockup e duplo CTA
3. **Problema** — dores do público-alvo
4. **Solução** — proposta de valor em 4 etapas
5. **O que você vai aprender** — 6 cards temáticos
6. **Conteúdo programático** — 7 módulos com accordion expansível
7. **Como o curso funciona** — formato e entregáveis
8. **Para quem é (e não é)**
9. **Materiais inclusos** + kit recomendado
10. **Diferenciais**
11. **Instrutor**
12. **Depoimentos** (placeholders — substitua antes de publicar)
13. **Oferta e preço**
14. **Garantia**
15. **FAQ** com accordion
16. **Footer**

---

## 🚀 Como rodar localmente

Pré-requisito: Node.js 18.17+ ou 20+.

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo dev
npm run dev

# 3. Abrir http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

---

## ✏️ Como personalizar o conteúdo

Toda a configuração editável está centralizada em arquivos de dados — você raramente precisa mexer nos componentes.

### `src/app/data/site.ts`
Nome do curso, link de checkout, preço, dados do instrutor, garantia, WhatsApp, redes sociais.

```ts
export const siteConfig = {
  courseName: "Eletrônica Prática com IoT",
  checkoutUrl: "https://pay.hotmart.com/SEU_LINK", // ← troque aqui
  pricing: {
    fullPrice: "R$ 597",
    promoPrice: "R$ 397",
    installments: "12x de R$ 39,72",
    discount: "33% OFF de lançamento",
  },
  instructor: {
    name: "Seu Nome",
    title: "Professor e Pesquisador",
    bio: "...",
    credentials: ["...", "..."],
  },
};
```

### `src/app/data/curriculum.ts`
Os 7 módulos com tópicos e entregáveis. Edite títulos, summary, topics, deliverables.

### `src/app/data/faq.ts`
Lista de perguntas e respostas. Adicione, remova ou edite à vontade.

### `src/app/data/testimonials.ts`
**⚠️ Os depoimentos atuais são placeholders fictícios.** Substitua por depoimentos reais antes de publicar.

### `src/app/layout.tsx`
Metadata SEO (title, description, Open Graph, Twitter). Defina a variável de ambiente `NEXT_PUBLIC_SITE_URL` com a URL final.

---

## 🌐 Deploy na Vercel

### Opção A — Via GitHub (recomendada)

1. **Crie um repositório no GitHub**
   ```bash
   cd curso-eletronica-iot
   git init
   git add .
   git commit -m "feat: landing page inicial"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/curso-eletronica-iot.git
   git push -u origin main
   ```

2. **Importe na Vercel**
   - Acesse [vercel.com/new](https://vercel.com/new)
   - Selecione o repositório que você acabou de criar
   - Framework: detectado automaticamente como **Next.js**
   - Clique em **Deploy** — pronto, sem configuração adicional

3. **Variáveis de ambiente (opcional)**
   - `NEXT_PUBLIC_SITE_URL` → URL final do site (ex: `https://meucurso.com.br`)

### Opção B — Via Vercel CLI

```bash
npm i -g vercel
vercel
```

Siga o prompt; o deploy será feito direto da pasta local.

---

## 🛒 Integrando a plataforma de checkout

Edite `src/app/data/site.ts` e troque `checkoutUrl` para o seu link da Hotmart, Eduzz, Kiwify, Stripe, Mercado Pago, PagSeguro ou checkout próprio.

Todos os botões "Quero me matricular", "Comprar agora", "Garantir minha vaga" usam essa única variável — basta trocar uma vez.

---

## 📊 Adicionando Analytics

### Google Analytics 4
1. Em `src/app/layout.tsx`, adicione antes de `</body>`:
   ```tsx
   import Script from "next/script";

   <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX" strategy="afterInteractive" />
   <Script id="ga4" strategy="afterInteractive">
     {`window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date()); gtag('config', 'G-XXXXXXX');`}
   </Script>
   ```

### Meta Pixel
Mesmo padrão acima, usando `next/script` com `strategy="afterInteractive"` no `layout.tsx`.

---

## 🎨 Paleta de cores

Definida em `tailwind.config.ts`:

- `ink-950` `#070B14` — fundo principal (preto azulado)
- `ink-900` `#0B1220` — fundo de cards
- `electric-500` `#3B82F6` — azul elétrico (CTA, destaque)
- `electric-600` `#2563EB` — azul escuro
- `signal-400` `#4ADE80` — verde tecnológico (sucesso, garantia)
- `amber-accent` `#F59E0B` — laranja (atenção, bônus)

---

## ✅ Checklist antes de publicar

- [ ] Substituir nome do instrutor e bio em `site.ts`
- [ ] Trocar preço e link de checkout em `site.ts`
- [ ] Adicionar URL real em `NEXT_PUBLIC_SITE_URL`
- [ ] Substituir depoimentos placeholder por reais (ou remover a seção)
- [ ] Adicionar foto do instrutor (substituir placeholder de iniciais)
- [ ] Configurar Google Analytics e Meta Pixel
- [ ] Validar links de WhatsApp, política de privacidade, termos
- [ ] Testar fluxo de compra real até o checkout
- [ ] Configurar OG image (1200x630) em `/public/og-image.png` e atualizar `layout.tsx`

---

## 📦 Stack

- [Next.js 14](https://nextjs.org/) — framework React com App Router
- [Tailwind CSS 3.4](https://tailwindcss.com/) — utility-first CSS
- [TypeScript 5](https://www.typescriptlang.org/) — type safety
- [next/font](https://nextjs.org/docs/app/api-reference/components/font) — fontes Google otimizadas

## 📄 Licença

Privado. Todos os direitos reservados.
