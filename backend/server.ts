import userRoutes from "./routes/user";
import express from "express";
import cors from "cors";
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// rotas do usuario
app.use("/cadastrar", userRoutes);

app.listen(PORT, () => {
  console.log(`RODANDO NA PORTA ${PORT}`);
});


//COMANDO PARA RODAR O SERVIDOR: npx ts-node-dev --respawn --transpile-only server.ts 