import aperitivos from "../assets/images/gallery/aperitivos.jpg";
import aperitivos2 from "../assets/images/gallery/aperitivos2.jpg";
import doces from "../assets/images/gallery/doces.jpg";
import doces2 from "../assets/images/gallery/doces2.jpg";
import feijoada from "../assets/images/gallery/feijoada.jpg";
import mesa from "../assets/images/gallery/mesa.jpg";
import pratoQuente from "../assets/images/gallery/prato-quente.jpg";

export default function Gastronomy() {
  const dishes = [
    {
      image: aperitivos,
      category: "Finger Foods",
      title: "Sabores que encantam desde o primeiro momento",
      description:
        "Aperitivos preparados para surpreender seus convidados.",
      featured: true,
    },
    {
      image: aperitivos2,
      category: "Aperitivos",
      title: "Detalhes que fazem a diferença",
      description:
        "Sabor e apresentação em cada detalhe.",
    },
    {
      image: pratoQuente,
      category: "Pratos Quentes",
      title: "Gastronomia para celebrar",
      description:
        "Pratos preparados com sabor e qualidade.",
    },
    {
      image: mesa,
      category: "Experiência",
      title: "Tudo preparado para o seu evento",
      description:
        "Uma experiência completa em cada detalhe.",
    },
    {
      image: feijoada,
      category: "Tradicionais",
      title: "Sabores que aproximam",
      description:
        "Receitas marcantes para momentos especiais.",
    },
    {
      image: doces,
      category: "Sobremesas",
      title: "Um final doce para sua celebração",
      description:
        "Doces preparados para deixar aquele gostinho de quero mais.",
    },
    {
      image: doces2,
      category: "Doces Artesanais",
      title: "Pequenos detalhes, grandes memórias",
      description:
        "Uma seleção especial para completar seu evento.",
    },
  ];

  return (
    <section
      id="gastronomia"
      className="relative overflow-hidden bg-[#090909] py-28 lg:py-36"
    >
      

      <div
        className="
          pointer-events-none
          absolute
          left-[-180px]
          top-[-150px]
          h-[450px]
          w-[450px]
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
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#D4AF37]/5
          blur-[130px]
        "
      />

      <div className="mx-auto max-w-4xl px-6 text-center">

        {/* CABEÇALHO */}

        <div className="max-w-4xl">

          <span
            className="
              text-sm
              uppercase
              tracking-[6px]
              text-[#D4AF37]
            "
          >
            Nossa Gastronomia
          </span>

          <h2
            className="
              mt-5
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
            Sabores preparados para transformar qualquer evento em uma
            experiência inesquecível.
          </h2>

          <p
            className="
              mt-8
              max-w-3xl
              text-lg
              leading-8
              text-gray-400
            "
          >
            Dos finger foods às refeições completas, cada prato é preparado
            com cuidado, qualidade e atenção aos detalhes para surpreender
            seus convidados.
          </p>

        </div>

        {/* CATEGORIAS */}

        <div
          className="
            mt-10
            flex
            flex-wrap
            gap-x-5
            gap-y-3
            text-xs
            uppercase
            tracking-[3px]
            text-[#D4AF37]/80
          "
        >
          <span>Finger Foods</span>
          <span>•</span>
          <span>Pratos Quentes</span>
          <span>•</span>
          <span>Tradicionais</span>
          <span>•</span>
          <span>Sobremesas</span>
        </div>

        {/* GALERIA */}

        <div
          className="
            mt-20
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            lg:grid-cols-12
          "
        >

          {dishes.map((dish, index) => (

            <div
              key={index}
              className={`
                group
                relative
                overflow-hidden
                rounded-[28px]
                ${
                  dish.featured
                    ? "lg:col-span-7 lg:row-span-2"
                    : "lg:col-span-5"
                }
              `}
            >

              {/* IMAGEM */}

              <img
                src={dish.image}
                alt={dish.title}
                className={`
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-105
                  ${
                    dish.featured
                      ? "h-[620px] lg:h-[760px]"
                      : "h-[420px] lg:h-[440px]"
                  }
                `}
              />

              {/* OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/90
                  via-black/20
                  to-transparent
                  opacity-90
                  transition-opacity
                  duration-500
                  group-hover:opacity-100
                "
              />

              {/* BORDA */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-[28px]
                  border
                  border-white/10
                  transition-all
                  duration-500
                  group-hover:border-[#D4AF37]/60
                "
              />

              {/* CONTEÚDO */}

              <div
                className={`
                  absolute
                  bottom-0
                  left-0
                  right-0
                  p-6
                  lg:p-8
                  ${
                    dish.featured
                      ? "lg:p-10"
                      : ""
                  }
                `}
              >

                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[4px]
                    text-[#D4AF37]
                  "
                >
                  {dish.category}
                </span>

                <h3
                  className={`
                    mt-3
                    font-normal
                    leading-tight
                    text-white
                    ${
                      dish.featured
                        ? "text-3xl lg:text-4xl"
                        : "text-2xl"
                    }
                  `}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {dish.title}
                </h3>

                <p
                  className="
                    mt-2
                    max-w-lg
                    text-sm
                    leading-5
                    text-gray-300
                    line-clamp-2
                  "
                >
                  {dish.description}
                </p>

              </div>

              {/* BRILHO */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-gradient-to-tr
                  from-[#D4AF37]/0
                  via-white/0
                  to-white/10
                  opacity-0
                  transition-opacity
                  duration-700
                  group-hover:opacity-100
                "
              />

            </div>

          ))}

        </div>

        {/* FRASE FINAL */}

        <div
          className="
            mt-20
            border-t
            border-white/10
            pt-12
          "
        >

          <div
            className="
              flex
              flex-col
              justify-between
              gap-8
              md:flex-row
              md:items-end
            "
          >

            <div>

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[5px]
                  text-[#D4AF37]
                "
              >
                O sabor da celebração
              </span>

              <h3
                className="
                  mt-4
                  max-w-2xl
                  text-3xl
                  leading-tight
                  text-white
                  md:text-4xl
                "
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                Porque momentos especiais merecem sabores à altura.
              </h3>

            </div>

            <a
              href={`https://wa.me/5581986252730?text=${encodeURIComponent(
                "Olá! Conheci a Hora do Buffet pelo site e gostaria de saber mais sobre os serviços e opções de cardápio."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-[#D4AF37]/50
                px-7
                py-3.5
                text-sm
                font-semibold
                uppercase
                tracking-wider
                text-[#D4AF37]
                transition-all
                duration-300
                hover:bg-[#D4AF37]
                hover:text-black
                hover:shadow-[0_0_30px_rgba(212,175,55,.25)]
              "
            >
              Fale pelo WhatsApp →
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}