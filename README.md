# 💈 Barbearia Navalha de Ouro

Site institucional de página única (landing page) para uma barbearia tradicional. O projeto foi pensado para ser direto, bonito e fácil de adaptar: apresenta a marca, serviços, localização, perguntas frequentes e canais de contato em uma experiência moderna e responsiva.

> ✂️ Um projeto front-end simples, mas com base técnica atual — ideal como site real para pequenos negócios ou como portfólio de UI com Next.js.

---

<h3>💻<a href="https://site-barbearia-lgpage.vercel.app/"> Acessar Site do Projeto Aqui</a></h3>

## ✨ Visão geral

A aplicação é uma **single-page** construída com **Next.js (App Router)**. A navegação acontece por âncoras (`#sobre`, `#servicos`, etc.), com seções bem definidas e um visual escuro elegante que combina com a identidade de barbearia.

### O que o site entrega

- 🧭 **Header fixo** com navegação por seções e menu mobile (hambúrguer)
- 🪒 **Hero** com proposta de valor, CTAs e imagem de destaque
- 🧔 **Sobre** com história da barbearia e diferenciais
- 💇 **Serviços e preços** em cards claros e objetivos
- 📍 **Localização** com endereço, contato, horários e mapa incorporado (OpenStreetMap)
- ❓ **FAQ** com perguntas frequentes
- 📲 **Contato** com CTA para WhatsApp, telefone e formulário de mensagem
- 🦶 **Rodapé completo** com navegação, contatos, horários, redes sociais e CTA

---

## 🛠️ Stack e tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| **Next.js 16** | Framework React com App Router (`src/app`) |
| **React 19** | Biblioteca de UI |
| **TypeScript** | Tipagem estática (`strict: true`) |
| **Tailwind CSS v4** | Estilização utilitária + tema customizado via `@theme` |
| **@tailwindcss/turbopack** | Integração do Tailwind no pipeline do Turbopack |
| **Lucide React** | Ícones (menu, contato, horários, etc.) |
| **next/font** | Carregamento otimizado das fontes Geist e Playfair Display |
| **ESLint** | Padronização e análise estática (`eslint-config-next`) |
| **babel-plugin-react-compiler** | Habilitado no projeto (`reactCompiler: true`) |

### Detalhes técnicos relevantes

- ⚙️ **App Router** com `layout.tsx` e `page.tsx` em `src/app`.
- 🎨 **Design tokens** definidos em `src/app/globals.css` com `@theme` (paleta `barbearia-*` e famílias de fonte).
- 🧩 **Componentização por seção** em `src/components`, facilitando manutenção e evolução.
- 🖼️ **`next/image`** no hero para carregamento otimizado da imagem principal.
- 🚀 Configurações experimentais/modernas no `next.config.ts`:
  - `cacheComponents: true`
  - `partialPrefetching: true`
  - `reactCompiler: true`
  - regra do Turbopack para CSS com `@tailwindcss/turbopack`

---

## 📁 Estrutura do projeto

```text
.
├── public/                  # Imagens e assets estáticos
│   ├── hero-barber.jpg
│   └── logo.png
├── src/
│   ├── app/
│   │   ├── globals.css      # Estilos globais + tema Tailwind (@theme)
│   │   ├── layout.tsx       # Layout raiz, fontes e metadata
│   │   └── page.tsx         # Composição da página (seções)
│   └── components/
│       ├── Header.tsx       # Navegação fixa + menu mobile
│       ├── Hero.tsx         # Seção principal (hero)
│       ├── About.tsx        # Sobre a barbearia
│       ├── Services.tsx     # Lista de serviços e preços
│       ├── Location.tsx     # Endereço, horários e mapa
│       ├── Faq.tsx          # Perguntas frequentes
│       ├── Contact.tsx      # CTA e formulário de contato
│       └── Footer.tsx       # Rodapé completo
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 🚀 Como rodar localmente

### Pré-requisitos

- **Node.js** (recomendado: versão LTS recente)
- **npm** (ou outro gerenciador compatível)

### 1) Clonar o repositório

```bash
git clone <url-do-repositorio>
cd barbearia-simples
```

### 2) Instalar dependências

```bash
npm install
```

### 3) Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## 📜 Scripts disponíveis

```bash
npm run dev     # Sobe o ambiente de desenvolvimento (Next.js)
npm run build   # Gera o build de produção
npm run start   # Inicia o servidor em modo produção
npm run lint    # Executa o ESLint
```

> 💡 Dica: para checagem de tipos, você também pode rodar `npx tsc --noEmit`.

---

## 🎨 Personalização

Se você quiser adaptar este projeto para outra barbearia (ou outro negócio local), estes são os pontos principais:

- **Nome, descrição e SEO:** `src/app/layout.tsx` (`metadata`)
- **Identidade visual (cores/fontes):** `src/app/globals.css` (tokens em `@theme`)
- **Conteúdo das seções:** arquivos em `src/components/`
- **Serviços e preços:** `src/components/Services.tsx`
- **Endereço, mapa e horários:** `src/components/Location.tsx` e `src/components/Footer.tsx`
- **Links de WhatsApp/redes sociais:** `src/components/Contact.tsx` e `src/components/Footer.tsx`
- **Imagens:** pasta `public/`

### Observação importante

O formulário de contato e alguns links sociais estão com comportamento demonstrativo (placeholders/links genéricos). Para uso em produção, vale conectar o formulário a um serviço (ex.: API própria, Formspree, Resend, WhatsApp) e atualizar os links reais da marca.

---

## ☁️ Deploy

Por ser um projeto Next.js padrão, o deploy fica simples em plataformas como **Vercel**.

Fluxo geral:

1. Suba o repositório no GitHub.
2. Importe o projeto na Vercel.
3. Mantenha o comando de build padrão (`npm run build`).
4. Publique. ✅

Também é possível fazer deploy em outras plataformas que suportem Node.js/Next.js.

---

## ✅ Qualidade e boas práticas aplicadas

- Tipagem com TypeScript em modo estrito
- Estrutura enxuta e fácil de navegar
- Componentes separados por responsabilidade
- Estilo consistente com tokens de tema
- Layout responsivo (mobile e desktop)
- Uso de fontes otimizadas pelo Next.js

---

## 📌 Status do projeto

Projeto funcional como landing page institucional. Próximos passos naturais (caso você queira evoluir):

- [ ] Conectar o formulário a um backend/serviço de envio
- [ ] Trocar links de redes sociais por perfis reais
- [ ] Adicionar testes automatizados
- [ ] Incluir analytics (ex.: eventos de clique no WhatsApp)
- [ ] Melhorar acessibilidade/SEO com auditoria dedicada

---

## 📄 Licença

Este projeto não possui uma licença definida no repositório no momento. Se você pretende torná-lo aberto, adicione um arquivo `LICENSE` (por exemplo, MIT).

---

Feito com carinho, café e atenção aos detalhes. ☕💈
