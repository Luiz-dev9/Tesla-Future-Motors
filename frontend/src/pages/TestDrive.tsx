import { useState } from "react";
import React from "react";
import carro from "../assets/c2.png";

export default function TestDrive() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [modelo, setModelo] = useState("");

    function inviarFormulario(e: React.FormEvent<HTMLFormElement>){
         e.preventDefault();

         if(!nome || !email || !modelo) {
            alert("Preencha todos os campos");
            return;
         }

         alert("Cadastro concluido com sucesso!")
   
    }

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center px-8 pt-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${carro})` }}
    >

   <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Lado Esquerdo: Texto Impactante */}
        <div className="max-w-xl text-white">
          <h2 className="text-5xl font-extrabold uppercase tracking-tighter mb-4">
            O poder da <span className="text-orange-500">experiência</span>
          </h2>
          <p className="text-lg text-gray-200">
            Sinta a potência e o conforto do seu próximo carro. 
            Agende hoje mesmo e transforme seu desejo em realidade.
          </p>
        </div>

        <form onSubmit={inviarFormulario} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 w-full max-w-md shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-6">Agende seu Test Drive</h3>
          
          <div className="space-y-4">
            <input
            value={nome}
            onChange={(e) => setNome(e.target.value)} 
              type="text" 
              placeholder="Nome completo" 
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
            />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail" 
              className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-orange-500"
            />
            <select 
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
             className="w-full p-3 rounded-lg bg-white/10 border border-gray-500 text-gray-300 focus:outline-none focus:border-orange-500">
              <option className="text-black">Selecione o Modelo</option>
              <option className="text-black">Esportivo X</option>
              <option className="text-black">SUV Premium</option>
            </select>
            
            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 transition-colors text-white font-bold py-3 rounded-lg uppercase tracking-wider">
              Reservar Agora
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}