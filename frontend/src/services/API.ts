const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function cadastrarPedido(dados: {
  nome: string;
  email: string;
  pagamento: string;
}) {
  const response = await fetch(`${API}/cadastrar`, {
    method: "POST",
    headers: {"Content-Type": "application/json",},
    body: JSON.stringify(dados),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Erro ao cadastrar pedido");
  }

  return data;
}