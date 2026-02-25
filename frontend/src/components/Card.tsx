import Interno from "../assets/interno.png";
import Carro from "../assets/Carro.png";
import Tesla from "../assets/teslas.png";

export default function Card() {
  const cards = [{ imagem: Interno }, { imagem: Carro }, { imagem: Tesla }];

  return (
    <div className="mt-8 flex flex-wrap justify-center gap-8">
      {cards.map((cardImg, index) => (
        <div
          key={index}
          className="group relative overflow-hidden rounded-xl bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20"
        >
          <img
            className="h-[200px] w-[350px] object-cover opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
            src={cardImg.imagem}
            alt="Car card"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-cyan-500/50" />
        </div>
      ))}
    </div>
  );
}
