import { useParams } from "react-router-dom";
import carroFundo from "../assets/image.png";
import { Prod } from "../data/prodCarro";
import { useForm } from "../hooks/UseForm";
import { cadastrarPedido } from "../services/API";

export default function Comprar() {
  const { id } = useParams();
  const carro = Prod.find((p) => p.id === Number(id));

  const { values, handleChange, resetForm } = useForm({
    nome: "",
    email: "",
    pagamento: "",
  });

 async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  try {
    await cadastrarPedido(values)
    alert("Cadastro realizado com sucesso!")
    resetForm();
   
  } catch (err) {
        alert("Erro ao conectar com o servidor. Por favor tente novamente");
        console.error(err);
    }
}

  if (!carro) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-3xl">Carro não encontrado</h1>
      </div>
    );
  }

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 md:px-16 pt-20 bg-cover bg-center mb-4"
      style={{ backgroundImage: `url(${carroFundo})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 container mx-auto flex flex-col lg:flex-row justify-between items-center gap-10">

        {/* INFO DO CARRO */}
        <div className="text-white max-w-2xl">
          <h1 className="text-5xl font-black uppercase italic mb-2">
            {carro.nome}
          </h1>

          <p className="text-orange-500 text-2xl font-bold mb-6">
            Preço sugerido: R$ {carro.price.toLocaleString("pt-BR")}
          </p>

          <div className="grid grid-cols-2 gap-4 bg-black/30 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
            <div>
              <span className="block text-gray-400 text-sm">Modelo</span>
              <p className="font-semibold">{carro.modelo}</p>
            </div>
            <div>
              <span className="block text-gray-400 text-sm">Categoria</span>
              <p className="font-semibold">{carro.categoria}</p>
              <p className="text-sm text-gray-400">
                Autonomia: {carro.autonomiaKm} km
              </p>
            </div>
          </div>
        </div>

        {/* FORMULÁRIO */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl"
        >
          <h3 className="text-white text-2xl font-bold mb-6 text-center">
            Finalizar Pedido
          </h3>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="nome"
              value={values.nome}
              onChange={handleChange}
              placeholder="Nome Completo"
              required
              className="bg-white/5 border border-white/20 p-3 rounded-lg text-white outline-none"
            />

            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              placeholder="E-mail"
              required
              className="bg-white/5 border border-white/20 p-3 rounded-lg text-white outline-none"
            />

            <select
              name="pagamento"
              value={values.pagamento}
              onChange={handleChange}
              required
              className="bg-white/10 border border-white/20 p-3 rounded-lg text-white outline-none"
            >
              <option value="" className="bg-zinc-900">
                Forma de pagamento
              </option>
              <option value="avista" className="bg-zinc-900">
                À Vista (Pix/Boleto)
              </option>
              <option value="financiamento" className="bg-zinc-900">
                Financiamento
              </option>
              <option value="consorcio" className="bg-zinc-900">
                Consórcio
              </option>
            </select>

            <button
              type="submit"
              className="mt-4 bg-orange-600 hover:bg-orange-500 text-white font-black py-4 rounded-xl transition active:scale-95"
            >
              Confirmar Reserva
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}
