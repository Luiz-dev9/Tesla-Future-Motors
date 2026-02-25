import { Router, Request, Response } from "express";
import { ResultSetHeader } from "mysql2";
import db from "../sql/db";
const router = Router();

router.post("/", (req: Request, res: Response) => {
  const { nome, email, pagamento } = req.body;
   console.log("DADOS RECEBIDOS:", { nome, email, pagamento });

  if (!nome || !email || !pagamento) {
    return res.status(400).json({
      message: "todos os campos são obrigatórios",
    });
  }

 db.query(
  "INSERT INTO cadastro_cliente (nome, email, formasDePagamento) VALUES (?, ?, ?)",
  [nome, email, pagamento],
  (err, result: ResultSetHeader) => {
    if (err) {
      if ((err as any).code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Este email já está cadastrado",
        });
      }

      console.error(err);
      return res.status(500).json({
        message: "erro ao cadastrar cliente",
      });
    }

    return res.status(201).json({
      message: "cliente cadastrado com sucesso",
      clienteId: result.insertId,
    });
  }
);
});

export default router;