import hero from "../assets/images/hero-very.png";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Imagem */}
      <img
        src={hero}
        alt="Hora do Buffet"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Gradiente */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

      {/* Conteúdo */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">

        {/* Marca d'água */}
        <h2
          className="
            absolute
            select-none
            text-[220px]
            font-bold
            opacity-[0.04]
            md:text-[320px]
          "
          style={{
            color: "#D4AF37",
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          AH
        </h2>

        {/* Título */}
        <h1
          className="
            text-6xl
            leading-none
            tracking-wide
            md:text-8xl
            lg:text-[108px]
          "
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#D4AF37",
          }}
        >
          Hora do Buffet
        </h1>

        {/* Subtítulo */}
        <p
          className="
            mt-8
            max-w-3xl
            text-xl
            leading-10
            text-gray-200
            md:text-2xl
          "
        >
          Transformando celebrações em experiências inesquecíveis.
        </p>

        {/* Categorias */}
        <div
          className="
            mt-12
            flex
            flex-wrap
            justify-center
            gap-4
            text-sm
            uppercase
            tracking-[5px]
            text-[#D4AF37]
          "
        >
          <span>Casamentos</span>

          <span>•</span>

          <span>Aniversários</span>

          <span>•</span>

          <span>Corporativos</span>
        </div>

        {/* Botão WhatsApp */}
        <a
          href="https://api.whatsapp.com/send?phone=5581986252730&text=Ol%C3%A1%21%20Encontrei%20o%20site%20da%20Hora%20do%20Buffet%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20meu%20evento."
          target="_blank"
          rel="noopener noreferrer"
          className="
            relative
            z-20
            mt-12
            inline-flex
            cursor-pointer
            items-center
            justify-center
            rounded-full
            bg-gradient-to-r
            from-[#C89B1D]
            via-[#D4AF37]
            to-[#F4D06F]
            px-14
            py-5
            font-semibold
            tracking-wide
            text-black
            shadow-[0_10px_35px_rgba(212,175,55,.35)]
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_15px_45px_rgba(212,175,55,.60)]
          "
        >
          SOLICITE UM ORÇAMENTO →
        </a>

        {/* Scroll */}
        <div
          className="
            absolute
            bottom-10
            flex
            animate-bounce
            flex-col
            items-center
            text-gray-300
          "
        >
          <span className="text-xs uppercase tracking-[4px]">
            Role para baixo
          </span>

          <span className="mt-2 text-xl">
            ⌄
          </span>
        </div>

      </div>
    </section>
  );
}