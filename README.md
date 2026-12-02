# Nossa Confraternização

Cardápio colaborativo da **Nossa Confraternização — 19 de dezembro de 2026**.

Um site completo, responsivo e pronto para produção onde os convidados registram o
que vão levar (comida ou bebida) e acompanham o cardápio em tempo real. A organização
gerencia tudo por um painel administrativo protegido.

---

## ✨ O que está incluído

**Site público**
- Página inicial com data, mensagem do evento, totais de comidas/bebidas e convidados.
- Cardápio com filtros (Tudo / Comidas / Bebidas), busca por item ou pessoa e contadores.
- Formulário de contribuição em menos de um minuto: nome, categoria, item e quantidade opcional.
- Atualização automática via Supabase Realtime (com polling de segurança).
- Layout mobile-first, tipografia elegante, tons de creme, verde-escuro e dourado.

**Painel administrativo** (`/admin`)
- Login com usuário e senha (hash scrypt + sessão assinada em cookie `httpOnly`).
- Estatísticas: total de contribuições, comidas, bebidas e convidados únicos.
- Lista completa com filtros, busca, edição e exclusão.
- Exportação do cardápio em **PDF** com identidade visual.
- Impressão formatada, botão de sair e proteção contra indexação.
- Sessão de 8 horas; nenhuma credencial fica no navegador.

**Banco de dados**
- Supabase (PostgreSQL) com RLS: leitura e cadastro público, edição/exclusão apenas via
  servidor com `service_role`.
- Data e hora de cada cadastro preservadas.
- Sem `localStorage` como banco.

---

## 🧱 Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 3 |
| Banco | Supabase (PostgreSQL + RLS + Realtime) |
| Ícones | Lucide React |
| PDF | jsPDF |
| Deploy | Vercel |

---

## 📁 Estrutura

```
.
├── app/
│   ├── (site)/                 # Páginas públicas com header e footer
│   │   ├── page.tsx            # Home
│   │   ├── cardapio/page.tsx   # Cardápio completo
│   │   └── adicionar/page.tsx  # Formulário de contribuição
│   ├── admin/
│   │   ├── login/page.tsx      # Acesso administrativo
│   │   └── page.tsx            # Painel (protegido no servidor)
│   ├── api/
│   │   ├── contributions/route.ts
│   │   └── admin/              # Login, logout, edição e exclusão
│   ├── layout.tsx              # Fontes, metadados e estilos globais
│   ├── globals.css             # Design system e estilos de impressão
│   ├── robots.ts / sitemap.ts / manifest.ts
│   └── not-found.tsx / error.tsx
├── components/
│   ├── admin/                  # Login, dashboard e diálogos
│   ├── contribution-form.tsx
│   ├── menu-board.tsx
│   ├── home-menu-preview.tsx
│   └── ...
├── hooks/use-live-contributions.ts
├── lib/
│   ├── server/                 # Supabase, auth, validação, fallback local
│   ├── client/pdf.ts           # Geração do PDF
│   ├── constants.ts / format.ts / types.ts / validation.ts
│   └── browser/supabase.ts
├── scripts/                    # hash-password, secret, seed, smoke-test
├── supabase/schema.sql         # Tabela, RLS, índices e Realtime
└── .env.example
```

---

## 🚀 Rodando localmente

Requisitos: **Node.js 20+** e npm.

```bash
# 1. Instale as dependências
npm install

# 2. Crie o arquivo de ambiente
cp .env.example .env.local
```

### Gerando as credenciais administrativas

```bash
# Gera o hash da senha (a senha em texto puro não é salva)
npm run hash-password -- "UmaSenhaForte#2026"

# Gera o segredo que assina a sessão
npm run secret
```

Copie as linhas `ADMIN_PASSWORD_HASH=...` e `AUTH_SECRET=...` para o `.env.local`.
O usuário inicial é definido em `ADMIN_USERNAME` (padrão: `admin`).

> ⚠️ O `.env.local` está no `.gitignore`. Nunca faça commit de senhas, hashes ou chaves.

### Iniciando

```bash
npm run dev
```

Acesse:
- Site: http://localhost:3000
- Cardápio: http://localhost:3000/cardapio
- Painel: http://localhost:3000/admin

**Modo de desenvolvimento sem Supabase:** se as variáveis do Supabase não estiverem
preenchidas, o projeto usa um armazenamento local em arquivo (`.data/contributions.json`)
apenas para desenvolvimento e testes. **Em produção o Supabase é obrigatório** — o
filesystem da Vercel é somente leitura. Nenhum dado é gravado no `localStorage`.

---

## 🗄️ Configurando o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No menu **SQL Editor**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql)
   e execute. Isso cria a tabela, os índices, o trigger de `updated_at`, as policies de
   RLS e habilita o Realtime.
3. Vá em **Project Settings → API** e copie:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (secreta, somente servidor)
4. Preencha o `.env.local` e reinicie o `npm run dev`.
5. (Opcional) Popule com exemplos para visualizar o layout:

```bash
npm run seed
```

### Sobre o RLS

| Operação | anon (público) | service_role (servidor) |
| --- | --- | --- |
| Ler cardápio | ✅ permitido | ✅ |
| Cadastrar contribuição | ✅ permitido (com validação) | ✅ |
| Editar contribuição | ❌ negado | ✅ |
| Excluir contribuição | ❌ negado | ✅ |

A `service_role` **nunca** é enviada ao navegador: só é usada em route handlers no
servidor (`lib/server/*`). A chave anon é usada apenas para o canal Realtime.

> Caso o Realtime não esteja ativo, o cardápio continua atualizando automaticamente
> a cada 12–20 segundos e ao voltar o foco para a página.

---

## 🔐 Painel administrativo

- URL: `/admin` (redireciona para `/admin/login` se não houver sessão).
- Usuário inicial: `admin`.
- A senha inicial está configurada apenas no `.env.local` local (fora do Git).
- **Troque a senha antes de publicar**:

```bash
npm run hash-password -- "NovaSenhaForte"
# Atualize ADMIN_PASSWORD_HASH no .env.local e na Vercel
```

Recursos do painel:
- visão geral e estatísticas;
- consulta de comidas e bebidas separadamente;
- edição e exclusão com confirmação;
- exportação em PDF;
- impressão da lista completa;
- sair do painel.

A sessão expira em 8 horas. O cookie é `httpOnly`, `SameSite=Lax`, assinado com
HMAC-SHA256 e `Secure` em produção.

---

## 📜 Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Executa o build de produção |
| `npm run typecheck` | Checagem de tipos TypeScript |
| `npm run lint` | Lint do Next.js |
| `npm run hash-password -- "senha"` | Gera `ADMIN_PASSWORD_HASH` (scrypt) |
| `npm run secret` | Gera `AUTH_SECRET` |
| `npm run seed` | Insere contribuições de exemplo (Supabase ou fallback local) |
| `npm run test:smoke` | Teste ponta a ponta via HTTP (com o servidor rodando) |

---

## ☁️ Publicar no GitHub

```bash
git init
git add .
git commit -m "feat: cardápio colaborativo da Nossa Confraternização"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/nossa-confraternizacao.git
git push -u origin main
```

Antes de commitar, confirme que nenhum segredo será enviado:

```bash
git status --short
git check-ignore -v .env.local   # deve mostrar que o arquivo está ignorado
```

Arquivos que **não** devem ir para o repositório: `.env.local`, `.env`, `.data/`,
`.next/`, `node_modules/`. O `.gitignore` já cobre todos eles.

---

## ▲ Publicar na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Framework: **Next.js** (detectado automaticamente). Build: `npm run build`.
3. Em **Settings → Environment Variables**, cadastre (Production e Preview):

   | Variável | Onde obter |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | URL final do site (ex.: `https://nossa-confraternizacao.vercel.app`) |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → API |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → API (secreta) |
   | `ADMIN_USERNAME` | usuário escolhido |
   | `ADMIN_PASSWORD_HASH` | gerado com `npm run hash-password` |
   | `AUTH_SECRET` | gerado com `npm run secret` |

4. Clique em **Deploy**. Após o primeiro deploy, ajuste `NEXT_PUBLIC_SITE_URL` para a
   URL definitiva e faça um novo deploy.
5. Teste o cadastro em dois celulares diferentes — o cardápio deve atualizar sozinho.

> Em produção, sem `SUPABASE_SERVICE_ROLE_KEY` as operações do painel falham com uma
> mensagem clara. Isso é intencional: nunca há gravação em arquivo na Vercel.

---

## ✅ Checklist de testes

Validação executada em build de produção local (`npm run build` + `npm start`),
com o fallback `.data/` e também verificações de interface no navegador.

- [x] Cadastro de comida
- [x] Cadastro de bebida
- [x] Validação de campos obrigatórios e limites
- [x] Proteção contra bots (honeypot) e limite de tentativas
- [x] Visualização pública do cardápio
- [x] Contadores, filtros por categoria e busca
- [x] Atualização automática do cardápio (polling de 12–20 s)
- [x] Autenticação administrativa (login, sessão `httpOnly`, logout)
- [x] Bloqueio de edição/exclusão sem sessão (401)
- [x] Edição de cadastro
- [x] Exclusão de cadastro
- [x] Exportação em PDF (arquivo válido, 1 página, itens de teste)
- [x] Impressão da lista (layout de impressão em uma página A4)
- [x] Layout mobile (390 px) e desktop (1366 px), sem rolagem horizontal
- [x] Build de produção e checagem de tipos sem erros
- [x] RLS: update/delete negados para `anon`
- [x] `npm audit` sem vulnerabilidades conhecidas

### Teste automatizado

Com o servidor rodando (`npm start`), execute:

```bash
# macOS/Linux
ADMIN_PASSWORD="sua-senha" npm run test:smoke

# Windows (PowerShell)
$env:ADMIN_PASSWORD="sua-senha"; npm run test:smoke
```

O script cria uma comida e uma bebida, valida a listagem pública, testa erros de
validação e honeypot, confirma o bloqueio sem sessão, faz login, edita, exclui,
verifica logout e limpa os dados criados. Resultado da última execução:
**23 verificações aprovadas, 0 falhas**.

Para repetir os testes manuais de interface:

1. Abra `/adicionar` e cadastre uma comida e uma bebida.
2. Abra `/cardapio` em duas abas e confirme a atualização automática.
3. Entre em `/admin` com as credenciais configuradas.
4. Edite e exclua um item; confirme no cardápio público.
5. Exporte o PDF e imprima a lista.
6. Teste em viewport mobile (DevTools → iPhone) ou em um celular real.

---

## 🔒 Segurança

- **Sem senha no código**: apenas hash scrypt em variável de ambiente.
- **Sessão assinada** (HMAC-SHA256) em cookie `httpOnly`; comparação em tempo constante.
- **Rate limiting** em login (8 tentativas/10 min) e cadastros (10/10 min) por IP.
- **Honeypot** anti-bot no formulário público.
- **Same-origin** verificado nas mutações administrativas.
- **Validação** no cliente e no servidor (tamanhos, categoria, campos obrigatórios).
- **RLS** restritivo no Supabase; `service_role` somente no servidor.
- **Headers** de segurança e `noindex` na área administrativa.
- Erros internos não são expostos ao usuário.

> O rate limiting é em memória por instância. Para proteção distribuída em larga escala,
> adicione um limitador compartilhado (ex.: Upstash Redis).

---

## 🧩 Personalização rápida

- **Data, nome e mensagem:** `lib/constants.ts`.
- **Cores e tipografia:** `tailwind.config.ts` e fontes em `app/layout.tsx`.
- **Sugestões de itens:** `FOOD_SUGGESTIONS` / `DRINK_SUGGESTIONS` em `lib/constants.ts`.
- **Textos e seções:** `app/(site)/page.tsx` e componentes correspondentes.

---

Feito para celebrar junto. 🥂
