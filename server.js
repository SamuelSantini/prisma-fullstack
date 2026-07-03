import "dotenv/config";
import express from "express";
import { PrismaClient } from "./prisma/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const app = express();
const prisma = new PrismaClient({ adapter });

app.use(express.json());
app.use(express.static("."));

app.get("/api/registros", async (req, res) => {
  const registros = await prisma.registro.findMany();
  res.json(registros);
});

app.post("/api/registros", async (req, res) => {
  const registro = await prisma.registro.create({
    data: { nome: req.body.nome },
  });
  res.json(registro);
});

app.delete("/api/registros/ultimo", async (req, res) => {
  const ultimo = await prisma.registro.findFirst({
    orderBy: { id: "desc" },
  });
  if (!ultimo) return res.json(null);
  await prisma.registro.delete({ where: { id: ultimo.id } });
  res.json(ultimo);
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
