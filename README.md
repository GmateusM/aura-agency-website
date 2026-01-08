# Aura - Agência de Influenciadores Virtuais

Plataforma profissional para agenciamento de modelos virtuais.

## Tecnologias
- **Frontend**: HTML5, CSS3 (Design System), JavaScript Vanilla.
- **Backend**: Node.js, Express.
- **Banco de Dados**: MongoDB.

## Pré-requisitos
- Node.js instalado.
- MongoDB rodando localmente (ou configure `MONGO_URI` no `.env`).

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor:
```bash
node server.js
```
Ou para desenvolvimento (com nodemon):
```bash
npx nodemon server.js
```

3. Acesse:
- **Landing Page**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin.html

## Funcionalidades
- **Galeria Dinâmica**: Modelos carregadas via API.
- **Captura de Leads**: Formulário funcional salvo no MongoDB.
- **Dark Mode**: Alternância de tema com persistência local.
- **Painel Admin**: Adicionar/Remover modelos e visualizar leads.

## Estrutura
- `public/`: Arquivos estáticos (HTML, CSS, JS).
- `models/`: Schemas do MongoDB.
- `server.js`: Servidor e API.
