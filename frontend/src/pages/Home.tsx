import Logo  from "../assets/Carro.mp4";
import Header from "../components/Hedear";
import Card from "../components/Card";
import carr0 from "../assets/c1.png"
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  function navegar(){
    setLoading(true)
    
    setTimeout(() => {
      navigate("/test")
    },3000)
  }
  
  return (
    <>
    <Header/>
    <div className="relative w-full h-screen overflow-hidden">
      <video
        src={Logo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

     {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center">
        <h1 className="text-5xl font-bold mb-4">Carros em Movimento</h1>
        <p className="text-lg mb-6 p-1">Velocidade, potência e design</p>

        <div className="">

        <button className=" bg-white text-black font-semibold  px-6 py-3 mt-4  rounded-full  shadow-lg  hover:bg-gray-200 cursor-pointer hover:scale-105  active:scale-95  transition-all duration-300">
          Ver modelos
        </button>

          <button onClick={() => navigate("/testeDrive")} className="bg-blue-600 p-3 rounded-full m-2 hover:bg-blue-700 cursor-pointer font-bold" >
            Teste Drive
          </button>
        </div>

      </div>

    </div>
    <Card/>

    <section className="bg-black text-white py-24 px-6">
  <div className="max-w-7xl mx-auto">

    {/* Título */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold tracking-wide text-blue-600">
        Tecnologia que move o futuro
      </h2>
      <p className="mt-4 text-white/70 max-w-2xl mx-auto">
        Cada detalhe é pensado para entregar desempenho, segurança e inovação.
      </p>
    </div>

    {/* Cards de benefícios */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      
      <div className="bg-neutral-900 p-8 rounded-2xl hover:bg-neutral-800 transition">
        <h3 className="text-2xl font-semibold mb-3">Desempenho</h3>
        <p className="text-white/70">
          Aceleração instantânea, resposta precisa e potência elétrica de alto nível.
        </p>
      </div>

      <div className="bg-neutral-900 p-8 rounded-2xl hover:bg-neutral-800 transition">
        <h3 className="text-2xl font-semibold mb-3">Autonomia</h3>
        <p className="text-white/70">
          Baterias de longa duração para viagens sem preocupações.
        </p>
      </div>

      <div className="bg-neutral-900 p-8 rounded-2xl hover:bg-neutral-800 transition">
        <h3 className="text-2xl font-semibold mb-3">Tecnologia</h3>
        <p className="text-white/70">
          Sistemas inteligentes que evoluem com atualizações constantes.
        </p>
      </div>

    </div>

    {/* Banner destaque */}
    <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      <div>
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          Design que impressiona
        </h3>
        <p className="text-white/70 mb-6">
          Linhas aerodinâmicas, interior minimalista e conforto premium
          criam uma experiência única ao dirigir.
        </p>

        <button
        onClick={navegar}
          className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">
          {loading  ? "carregando..." : "Ver modelos"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-3xl">
        <img
          src={carr0}
          alt="Carro Tesla"
          className="w-full h-full object-cover hover:scale-105 transition duration-700"
          />
      </div>

    </div>
         
  </div>
</section>

</>
  );
}
