# fulstaquinho

## Estrutura de pastas

```
fulstaquinho/
├── prisma/
│   ├── schema.prisma
│   └── generated/prisma/   ← criada pelo prisma generate (não criar manualmente)
├── prisma.config.ts        ← criado pelo prisma init
├── .env                    ← criado pelo prisma init (editar a URL)
├── server.js
├── index.html
├── style.css
└── script.js
```

## Passo a passo

### 1. Instalar dependências

```bash
npm install
```

### 2. Inicializar o Prisma

```bash
npx prisma init 
```

Cria automaticamente:
- `.env` (com URL de exemplo)
- `prisma/schema.prisma`
- `prisma.config.ts`

### 3. Editar o `.env`

Substitua a URL de exemplo pela conexão do projeto:

```env
DATABASE_URL="postgresql://usuario:senha@rede:porta/nome_do_banco?schema=public"
```

### 4. Configurar o `schema.prisma`

Defina o generator com `output` e o model:

```prisma
generator client {
  provider = "prisma-client"
  output   = "./generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model Registro {
  id   Int    @id @default(autoincrement())
  nome String
}
```

### 5. Gerar o Prisma Client

```bash
npx prisma generate
```

Cria a pasta `prisma/generated/prisma/` usada no import do `server.js`.

### 6. Criar tabelas no banco

```bash
npx prisma db push
```

### 7. Iniciar o servidor

```bash
npm start
```

Acesse: http://localhost:3000

## Parar o servidor (CMD)

```bash
netstat -ano | findstr :3000
taskkill /F /PID <numero_do_pid>
```

Ou:

```bash
taskkill /F /IM node.exe
```
