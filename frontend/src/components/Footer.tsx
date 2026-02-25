export default function Footer() {
  return (
    <footer className="bg-black border-t border-blue-600/60 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* Top */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          
          {/* Logo */}
          <div className="text-2xl font-semibold tracking-[0.35em]">
            TESLA
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-8 text-sm text-white/70">
            {["Model S", "Model 3", "Model X", "Model Y"].map((item) => (
              <a
                key={item}
                href="#"
                className="relative transition hover:text-white
                after:absolute after:-bottom-1 after:left-0
                after:h-[2px] after:w-0 after:bg-blue-500
                after:transition-all after:duration-300
                hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/10" />

        {/* Bottom */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-xs text-white/60">
          
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Tesla. Todos os direitos reservados.
          </p>

          <p className="text-center text-[13px]">
            Desenvolvido por{" "}
            <a
              href="#"
              className="ml-1 text-blue-400 hover:text-blue-500
              border-b border-transparent hover:border-blue-500 transition"
            >
              Luiz.dev
            </a>
          </p>

          <div className="flex justify-center gap-6">
            {["Privacidade", "Termos", "Contato"].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-white transition"
              >
                {item}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}
