import Fastify from "fastify";
import { clienteRoute } from "./routes/cliente";
import { produtoRoute } from "./routes/produto";
import { pedidoRoute } from "./routes/pedido";


const app = Fastify();


app.register(clienteRoute);
app.register(produtoRoute);
app.register(pedidoRoute);

app.get("/", async (request, reply) => {
  return reply.send("Server running...");
});

app.listen({ port: 3333 }).then(() => {
  console.log("Server running on http://localhost:3333");
});



