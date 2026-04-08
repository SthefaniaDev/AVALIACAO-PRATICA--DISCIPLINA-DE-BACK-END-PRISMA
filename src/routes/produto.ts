import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

type ProdutoBody = {
  nome: string;
  preco: number;
};

type ProdutoParams = {
  id: string;
};

export async function produtoRoute(app: FastifyInstance) {

  app.get("/produtos", async (request, response) => {
    const produtos = await prisma.produto.findMany();
    return response.send(produtos);
  });

  app.get("/produtos/:id", async (request, response) => {
    const { id } = request.params as ProdutoParams;

    const produto = await prisma.produto.findUnique({
      where: { id },
    });

    return response.send(produto);
  });
  
  app.post("/produtos", async (request, response) => {
    const { nome, preco } = request.body as ProdutoBody;

    const produto = await prisma.produto.create({
      data: { nome, preco },
    });

    return response.send(produto);
  });


}



