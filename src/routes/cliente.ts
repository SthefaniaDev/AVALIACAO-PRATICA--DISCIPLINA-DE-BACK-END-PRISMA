import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";

type ClienteBody = {
  nome: string;
  email: string;
};

type ClienteParams = {
  id: string;
};

export async function clienteRoute(app: FastifyInstance) {

  app.get("/clientes", async (request, response) => {
    const clientes = await prisma.cliente.findMany();
    return response.send(clientes);
  });

  app.get("/clientes/:id", async (request, response) => {
    const { id } = request.params as ClienteParams;

    const cliente = await prisma.cliente.findUnique({
      where: { id },
    });

    return response.send(cliente);
  });

  app.post("/clientes", async (request, response) => {
    const { nome, email } = request.body as ClienteBody;

    const cliente = await prisma.cliente.create({
      data: { nome, email },
    });

    return response.send(cliente);
  });
}



