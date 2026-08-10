export default function Testimonials() {
  const testimonials = [
    {
      text: "Amoreee, bom diaaaa! Aquele risoto de camarão... Perfeitooooo! Vocês fazem pra vender só ele?",
      category: "Gastronomia",
    },
    {
      text: "Muito obrigada por tudo. Foi excelente o serviço de vocês! Todos os profissionais muito atenciosos, além da comida ser realmente muito boa. Serviço diferenciado!",
      category: "Atendimento",
    },
    {
      text: "Eu acho que não vou conseguir colocar em palavras o tanto que quero agradecer e parabenizar você! Seu buffet foi elogiado absolutamente por TODO MUNDO da festa. Seus funcionários são maravilhosos, educados, atenciosos, cuidadosos, simpáticos, higiênicos... Seu cardápio é SENSACIONAL! IMPECÁVEL! DIVINO! DELICIOSO!",
      category: "Experiência",
    },
    {
      text: "Tudo mais uma vez impecável, tudo perfeito, tudo delicioso... todos os funcionários de uma simpatia, atenciosos. Simplesmente contratem a Hora do Buffet, pois é perfeito desde o primeiro contato até o fim.",
      category: "Experiência",
    },
    {
      text: "Seu Buffet foi maravilhoso! Tudo perfeito. Comidas deliciosas e equipe muito eficiente e atenciosa. Muito grata!",
      category: "Evento",
    },
  ];

  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-[#090909] py-28 lg:py-36"
    >
      {/* DECORAÇÃO */}

      <div
        className="
          pointer-events-none
          absolute
          left-[-180px]
          top-[100px]
          h-[400px]
          w-[400px]
          rounded-full
          bg-[#D4AF37]/5
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-[-180px]
          right-[-150px]
          h-[400px]
          w-[400px]
          rounded-full
          bg-[#D4AF37]/5
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* CABEÇALHO */}

        <div className="mx-auto max-w-3xl text-center">

          <span
            className="
              text-sm
              uppercase
              tracking-[6px]
              text-[#D4AF37]
            "
          >
            Depoimentos
          </span>

          <h2
            className="
              mt-5
              text-5xl
              font-normal
              leading-[1.05]
              text-white
              md:text-6xl
            "
            style={{
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Quem vive a experiência,
            <br />
            conta a história.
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
            O carinho dos nossos clientes é o que nos inspira a continuar
            fazendo cada evento com dedicação, sabor e cuidado.
          </p>

        </div>

        {/* DEPOIMENTOS */}

        <div
          className="
            mt-16
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >

          {testimonials.map((testimonial, index) => (

            <article
              key={index}
              className="
                group
                relative
                flex
                flex-col
                rounded-[28px]
                border
                border-white/10
                bg-[#111111]
                p-8
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#D4AF37]/40
                hover:shadow-[0_20px_60px_rgba(0,0,0,.35)]
              "
            >

              {/* ASPAS */}

              <div
                className="
                  absolute
                  right-7
                  top-4
                  text-[90px]
                  font-serif
                  leading-none
                  text-[#D4AF37]/10
                "
              >
                “
              </div>

              {/* ESTRELAS */}

              <div className="relative z-10 mb-7 flex gap-1">

                {[1, 2, 3, 4, 5].map((star) => (

                  <span
                    key={star}
                    className="text-lg text-[#D4AF37]"
                  >
                    ★
                  </span>

                ))}

              </div>

              {/* TEXTO */}

              <p
                className="
                  relative
                  z-10
                  text-[16px]
                  leading-8
                  text-gray-300
                "
              >
                “{testimonial.text}”
              </p>

              {/* RODAPÉ */}

              <div className="mt-8 border-t border-white/10 pt-6">

                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[3px]
                    text-[#D4AF37]
                  "
                >
                  {testimonial.category}
                </span>

                <p className="mt-2 text-sm text-gray-500">
                  Cliente Hora do Buffet
                </p>

              </div>

            </article>

          ))}

        </div>

        {/* FRASE FINAL */}

        <div className="mt-16 text-center">

          <div className="mx-auto mb-6 h-px w-20 bg-[#D4AF37]/40" />

          <p
            className="
              text-sm
              uppercase
              tracking-[4px]
              text-gray-500
            "
          >
            Experiências reais. Histórias reais.
          </p>

        </div>

      </div>
    </section>
  );
}