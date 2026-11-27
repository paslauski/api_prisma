# api de produtos e categorias

## configuração

1. instale as dependências: `npm install`.
2. copie `.env.example` para `.env` e configure `DATABASE_URL` com os dados do seu mysql. não compartilhe o arquivo `.env`.
3. gere o prisma client: `npx prisma generate`.
4. aplique as migrations no banco: `npx prisma migrate deploy`.
5. inicie a api: `npm run dev`.

## estrutura do prisma

- `prisma/schema/schema.prisma`: configuração do client e do banco.
- `prisma/schema/produto.prisma`: modelo `Produto`.
- `prisma/schema/categoria.prisma`: modelo `Categoria`.
- `prisma/migrations/`: histórico das alterações do banco.

## rotas de produtos

- `POST /produtos/novo` — body: `{ "codigo": 10, "nome": "Teclado", "quantidade": 2, "preco": 80.5 }`.
- `GET /produtos/listar`.
- `PUT /produtos/:id` — body com um ou mais campos: `codigo`, `nome`, `quantidade`, `preco`.
- `DELETE /produtos/:id`.

O campo `total` é calculado pela api como `quantidade * preco`.

## rotas de categorias

- `POST /categorias/novo` — body: `{ "nome": "Periféricos" }`.
- `GET /categorias/listar`.
- `PUT /categorias/:id` — body: `{ "nome": "Acessórios" }`.
- `DELETE /categorias/:id`.

Os nomes são armazenados em letras maiúsculas. o nome da categoria é único.

## observações

- a api utiliza prisma com mysql e o adapter mariadb configurado no projeto.
- as migrations existentes foram preservadas.
