import { Prod } from "../data/prodCarro";
import { useNavigate } from "react-router-dom";

export default function CardPro() {

  const navigate = useNavigate();

  return (
    <>
        <h3 className="text-blue-500 mt-14 text-2xl font-semibold ">Invista no seu futuro</h3>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {Prod.map((p) => (
          <div
            key={p.id}
            className="  bg-white/5 backdrop-blur-md  border border-white/10  rounded-2xl  overflow-hidden  shadow-lg  transition-all duration-300  hover:scale-105 hover:border-blue-500/50">
            <img
              className="h-44 w-full object-cover"
              src={p.img}
              alt={p.nome}
            />

            <div className="p-5 text-white">
              <h3 className="text-lg font-semibold mb-2">{p.nome}</h3>

              <p className="text-sm text-white/70 mb-4">{p.desc}</p>

              <div className="flex items-center justify-between">
                <span className="text-blue-400 font-bold text-lg">
                  R$ {p.price.toFixed(2)}
                </span>

                <button onClick={() => navigate(`/infor/${p.id}`)} 
                className="bg-blue-600 cursor-pointer hover:bg-blue-700 px-4 py-2 rounded-full text-sm font-semibold transition">
                  Ver mais
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
