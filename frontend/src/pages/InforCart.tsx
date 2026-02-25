import { useParams } from "react-router-dom"; // parametro
import { Prod } from "../data/prodCarro";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InfoCarro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mensagem, setMensagem] = useState("");

  function navegar(){
      
    setMensagem("Carregando....")
    
    setTimeout(() => {
        navigate("/testeDrive")
    }, 3000)
  }

  const carro = Prod.find((p) => p.id === Number(id));

  if (!carro) {
    return <h1>Carro não encontrado</h1>;
  }

  return (
  <div className="min-h-screen mt-15 bg-neutral-950 text-white p-6 md:p-12 selection:bg-blue-500/30">
    {/* Cabeçalho de Categoria */}
    <header className="max-w-7xl mx-auto mb-10">
      <span className="text-blue-500 uppercase tracking-widest text-sm font-semibold">Categoria</span>
      <h3 className="text-4xl font-extrabold tracking-tight border-b border-white/10 pb-4">Modelo: {carro.modelo}</h3>
    </header>

    <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      
      {/* SEÇÃO DE IMAGENS */}
      <div className="flex flex-col-reverse md:flex-row gap-4">
        {/* Miniaturas */}
        <div className="flex md:flex-col gap-3 overflow-x-auto pb-2 md:pb-0">
          {[carro.img1, carro.img2, carro.img3].map((img, idx) => (
            <img
              key={idx}
              className="h-20 w-28 md:h-24 md:w-36 object-cover rounded-lg border-2 border-transparent hover:border-blue-500 cursor-pointer transition-all duration-300 opacity-70 hover:opacity-100"
              src={img}
              alt={`Miniatura ${idx + 1}`}
            />
          ))}
        </div>

        {/* Imagem Principal */}
        <div className="flex-1 group overflow-hidden rounded-3xl bg-zinc-900 border border-white/5 shadow-2xl">
          <img
            src={carro.img}
            alt={carro.nome}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>

      {/* SEÇÃO DE INFORMAÇÕES */}
      <div className="flex flex-col justify-center space-y-8">
        <div>
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {carro.nome}
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed max-w-lg">
            {carro.desc}
          </p>
        </div>

        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-white/5 inline-block w-fit">
          <p className="text-zinc-500 text-sm uppercase mb-1">Preço Sugerido</p>
          <span className="text-4xl font-mono font-bold text-blue-400">
            R$ {carro.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>

        {/* Ações */}
        <div className="flex flex-wrap gap-4 pt-4">
          <button onClick={navegar} className="flex-1 md:flex-none px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-600/20">
            Test Drive
          </button>
          <button onClick={() => navigate(`/compraCarro/${carro.id}`)} className="flex-1 md:flex-none px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white font-bold rounded-xl transition-all active:scale-95">
            Comprar Agora
          </button>
        </div>
          <span>{mensagem}</span>
      </div>

    </main>
  </div>
);
}
