export default function CTA() {
  const whatsappMessage = encodeURIComponent(
    "Olá! Conheci a Hora do Buffet pelo site e gostaria de solicitar um orçamento para o meu evento."
  );

  return (
    <section
      id="contato"
      className="
        relative
        overflow-hidden
        bg-[#090909]
        px-6
        py-28
        lg:py-36
      "
    >

      {/* FUNDO */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.10),transparent_55%)]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4AF37]/5
          blur-[120px]
        "
      />

      {/* CONTEÚDO */}

      <div className="relative mx-auto max-w-5xl text-center">

        <span
          className="
            text-sm
            uppercase
            tracking-[6px]
            text-[#D4AF37]
          "
        >
          Vamos criar juntos
        </span>

        <h2
          className="
            mt-6
            text-5xl
            font-normal
            leading-[1.05]
            text-white
            md:text-6xl
            lg:text-7xl
          "
          style={{
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          Seu próximo momento
          <br />
          especial começa aqui.
        </h2>

        <p
          className="
            mx-auto
            mt-7
            max-w-2xl
            text-lg
            leading-8
            text-gray-400
          "
        >
          Conte para nós como será o seu evento e deixe a Hora do Buffet
          cuidar dos sabores que farão parte dessa história.
        </p>

        {/* BOTÃO */}

        <a
          href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
            group
            mt-10
            inline-flex
            items-center
            gap-3
            rounded-full
            bg-[#D4AF37]
            px-9
            py-4
            text-sm
            font-semibold
            uppercase
            tracking-[2px]
            text-black
            shadow-[0_10px_40px_rgba(212,175,55,.25)]
            transition-all
            duration-300
            hover:scale-105
            hover:bg-[#E4C24B]
            hover:shadow-[0_15px_50px_rgba(212,175,55,.40)]
          "
        >
          Fale pelo WhatsApp

          <span
            className="
              text-lg
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          >
            →
          </span>

        </a>

        {/* INFORMAÇÃO */}

        <div
          className="
            mt-8
            flex
            flex-wrap
            justify-center
            gap-x-6
            gap-y-2
            text-xs
            uppercase
            tracking-[3px]
            text-gray-600
          "
        >
          <span>Casamentos</span>

          <span>•</span>

          <span>Aniversários</span>

          <span>•</span>

          <span>Corporativos</span>

          <span>•</span>

          <span>Confraternizações</span>
        </div>

      </div>

    </section>
  );
}