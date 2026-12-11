# Portfólio · Kauã Moreira

Portfólio pessoal de Kauã Moreira: análise e desenvolvimento de sistemas, engenharia de software e inteligência artificial.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Lucide

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000 (português) ou http://localhost:3000/en (inglês).

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/app/(pt)/` | Rota `/` em português (layout raiz próprio, `lang="pt-BR"`) |
| `src/app/(en)/en/` | Rota `/en` em inglês (layout raiz próprio, `lang="en"`) |
| `src/app/api/contact/` | Envio do formulário de contato via Resend |
| `src/app/icon.tsx`, `opengraph-image.tsx` | Favicon e imagem de compartilhamento gerados no build |
| `src/app/sitemap.ts`, `robots.ts` | SEO |
| `src/content/` | **Todo o conteúdo do site**: `pt.ts`, `en.ts` e `profile.ts` (links, projetos, LAB) |
| `src/components/` | Seções da página. Só `Header`, `Reveal` e `ContactForm` rodam no navegador |
| `src/lib/contact.ts` | Validação compartilhada entre formulário e API |

## Editando o conteúdo

- **Textos:** `src/content/pt.ts` e `src/content/en.ts`. Os dois arquivos têm a mesma estrutura (o TypeScript avisa se faltar algo em um deles).
- **Projetos:** imagens, links e tecnologias em `projectMeta` (`src/content/profile.ts`). Os textos de cada estudo de caso ficam em `projects.items` nos arquivos de idioma.
- **LAB:** a seção só aparece no site quando `labExperiments` (`src/content/profile.ts`) tem pelo menos um item. Adicione apenas experimentos reais.

## Formulário de contato

O formulário envia e-mails pelo [Resend](https://resend.com). Configure as variáveis (localmente em `.env.local`, ou na Vercel em *Settings → Environment Variables*):

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `RESEND_API_KEY` | sim | Chave da API do Resend |
| `CONTACT_TO_EMAIL` | não | Para quem as mensagens vão (padrão: kauacirinom@icloud.com) |
| `CONTACT_FROM_EMAIL` | não | Remetente (padrão: `onboarding@resend.dev`) |
| `CONTACT_AUTOREPLY` | não | `true` envia confirmação ao visitante. Exige domínio verificado no Resend |
| `NEXT_PUBLIC_SITE_URL` | não | URL pública do site, usada em SEO e compartilhamento (padrão: https://kauamoreira.vercel.app) |
