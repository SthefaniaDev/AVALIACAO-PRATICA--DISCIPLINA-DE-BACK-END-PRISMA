import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

type PedidoBody = {
  clienteId: string;
  produtos: string[];
};

export async function pedidoRoute(app: FastifyInstance) {

  app.get("/pedidos", async (request, response) => {
    const pedidos = await prisma.pedido.findMany({
      include: {
        cliente: true,
        produtos: true,
      },
    });

    return response.send(pedidos);
  });

  app.get("/pedidos/:id", async (request: any, response) => {
    const { id } = request.params;

    const pedido = await prisma.pedido.findUnique({
      where: { id },
      include: {
        cliente: true,
        produtos: true,
      },
    });

    return response.send(pedido);
  });

  app.post("/pedidos", async (request, response) => {
    const { clienteId, produtos } = request.body as PedidoBody;

    const cliente = await prisma.cliente.findUnique({
      where: { id: clienteId },
    });

    if (!cliente) {
      return response.status(400).send({ error: "Cliente não existe" });
    }

    const produtosEncontrados = await prisma.produto.findMany({
      where: {
        id: { in: produtos },
      },
    });

    for (const id of produtos) {
      const existe = produtosEncontrados.find(p => p.id === id);

      if (!existe) {
        return response.status(400).send({ error: "Produto inválido" });
      }
    }

    let valorTotal = 0;

    for (const produto of produtosEncontrados) {
      valorTotal += produto.preco;
    }

    const pedido = await prisma.pedido.create({
      data: {
        clienteId,
        valorTotal,
        produtos: {
          connect: produtos.map((id: string) => ({ id })),
        },
      },
    });

    return response.send(pedido);
  });

}
