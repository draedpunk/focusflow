# FocusFlow - Gerenciamento de Tempo e Tarefas

Sistema moderno de gerenciamento de tempo e tarefas com interface elegante e escura.

<img width="1915" height="847" alt="image" src="https://github.com/user-attachments/assets/2111f9b1-5f77-4bdc-a6ec-e28eab8a62ff" />
<img width="678" height="786" alt="image" src="https://github.com/user-attachments/assets/29a50409-80aa-4c31-9b62-717181788f9d" />



## Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase (Auth + Database)
- React Router
- Lucide React (ícones)
- date-fns (datas)

## Instalação

```bash
npm install
```

## Configuração do Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Vá em **SQL Editor** e execute o conteúdo do arquivo `schema.sql`
3. Copie a **URL do projeto** e a **chave anon** em **Settings > API**
4. Crie um arquivo `.env` na raiz do projeto:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

5. Em **Authentication > Settings**, desabilite "Confirm email" para facilitar testes

## Rodando o Projeto

```bash
npm run dev
```

Acesse `http://localhost:5173`

## Deploy na Vercel

1. Faça push do projeto para o GitHub
2. Vá em [vercel.com](https://vercel.com) e importe o repositório
3. Nas variáveis de ambiente, adicione:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. O framework será detectado automaticamente como Vite
5. Clique em Deploy

## Funcionalidades

- Cadastro e login com email/senha
- Recuperação de senha
- Dashboard com estatísticas
- CRUD completo de tarefas
- Filtros por status e prioridade
- Busca por texto
- Interface responsiva
- Segurança com RLS (Row Level Security)
