# MyClinic Web

Aplicação web do **MyClinic**, sistema de gestão para Microempreendedores Individuais (MEIs) da área da saúde. Consome a [MyClinic API](https://github.com/myclinicorg/myclinic-api).

Projeto acadêmico construído com Next.js seguindo a [documentação oficial](https://nextjs.org/docs) e a estrutura do curso [Next.js Learn](https://nextjs.org/learn/dashboard-app).

## Stack

- [Next.js 16](https://nextjs.org/docs) (App Router, Turbopack) e React 19
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/docs), com o tema do design em `app/ui/global.css`
- ESLint

## Pré-requisitos

- Node.js 20.9+
- [MyClinic API](https://github.com/myclinicorg/myclinic-api) rodando (por padrão em `http://localhost:3000`)

## Como rodar

```bash
npm install
cp .env.example .env
npm run dev
```

A aplicação sobe em `http://localhost:3001`.

Para entrar, use a conta de demonstração criada por `npx prisma db seed` na API: `demo@myclinic.local` / `myclinic-demo-2026` (só no ambiente local).

## Variáveis de ambiente

| Variável  | Descrição                                           |
| --------- | --------------------------------------------------- |
| `API_URL` | URL da MyClinic API, usada pelo servidor do Next.js |
| `PROXY_SECRET` | Opcional. Mesmo valor da `PROXY_SECRET` da API: com ela, o servidor do Next.js repassa o IP do usuário (`X-Forwarded-For`) para o limite de requisições da API |

## Deploy

- **App web:** https://myclinic-web.vercel.app
- **API:** https://myclinic-api-wivy.onrender.com ([repositório](https://github.com/myclinicorg/myclinic-api))

O navegador acessa só o app web; o servidor do Next.js chama a API pela variável `API_URL`. O banco é PostgreSQL, no Neon.

O app roda na [Vercel](https://vercel.com) (plano Hobby), com a API no Render (ver o README da MyClinic API). Importe o repositório
na Vercel (o framework Next.js é detectado sozinho) e defina `API_URL` (URL da API no Render) e `PROXY_SECRET` (mesmo valor da API).
A Vercel serve tudo em HTTPS, exigido pelo cookie de sessão (`secure`).

## Scripts

| Comando                       | Descrição                              |
| ----------------------------- | -------------------------------------- |
| `npm run dev`                 | Inicia em modo desenvolvimento         |
| `npm run build` / `npm start` | Compila e executa a versão de produção |
| `npm run lint`                | Lint (ESLint)                          |

## Estrutura

```
app/
  lib/   tipos, funções de leitura de dados, Server Actions, sessão e utilitários
  ui/    componentes de interface e estilos globais
proxy.ts redireciona entre as páginas públicas e a área logada conforme a sessão
```

## Convenções

- Uma branch por implementação (`feat/`, `fix/`, `chore/`, `docs/`), integrada à `main` ao final.
- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br), em português.
