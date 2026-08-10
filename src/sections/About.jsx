import about from "../assets/images/about.jpg";
import { Award, HeartHandshake, UtensilsCrossed } from "lucide-react";

export default function About() {
  return (
    <section
      id="sobre"
      className="relative w-full overflow-hidden bg-[#080808] py-28"
    >
      {/* LUZ DECORATIVA */}

      <div
        className="
          pointer-events-none
          absolute
          right-[-180px]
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
          bottom-[-200px]
          left-[-180px]
          h-[400px]
          w-[400px]
          rounded-full
          bg-[#D4AF37]/[0.03]
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* FOTO */}

          <div className="relative">

            <div className="group relative overflow-hidden rounded-[32px]">

              <img
                src={about}
                alt="Gastronomia da Hora do Buffet"
                className="
                  h-[480px]
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                  lg:h-[600px]
                "
              />

              {/* OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/60
                  via-transparent
                  to-transparent
                "
              />

              {/* BORDA */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-[32px]
                  border
                  border-white/10
                  transition-all
                  duration-500
                  group-hover:border-[#D4AF37]/40
                "
              />

            </div>


            {/* SELO 2019 PREMIUM */}

            <div
              className="
                absolute
                -bottom-8
                -right-5
                h-[142px]
                w-[142px]
                rounded-[30px]
                border
                border-[#D4AF37]/50
                bg-black/85
                shadow-[0_15px_50px_rgba(0,0,0,.65)]
                backdrop-blur-xl
                lg:-right-9
              "
            >

              {/* BORDA INTERNA */}

              <div
                className="
                  absolute
                  inset-[7px]
                  rounded-[24px]
                  border
                  border-[#D4AF37]/15
                "
              />

              {/* BRILHO */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  rounded-[30px]
                  bg-gradient-to-br
                  from-[#D4AF37]/10
                  via-transparent
                  to-transparent
                "
              />

              <div className="relative flex h-full flex-col items-center justify-center">

                <span
                  className="
                    text-5xl
                    leading-none
                    text-[#D4AF37]
                  "
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: "600",
                  }}
                >
                  2019
                </span>

                <div className="my-3 h-px w-9 bg-[#D4AF37]/60" />

                <span
                  className="
                    text-[9px]
                    uppercase
                    tracking-[4px]
                    text-white/70
                  "
                >
                  Desde
                </span>

              </div>

            </div>

          </div>


          {/* TEXTO */}

          <div>

            <span
              className="
                text-sm
                uppercase
                tracking-[6px]
                text-[#D4AF37]
              "
            >
              Nossa História
            </span>

            <h2
              className="
                mt-5
                text-5xl
                font-normal
                leading-[1.08]
                text-white
                md:text-6xl
              "
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Uma história construída com sabor, dedicação e momentos
              especiais.
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-8
                text-gray-400
              "
            >
              Desde 2019, a Hora do Buffet transforma eventos em experiências
              marcadas pelo sabor e pelo cuidado em cada detalhe.
            </p>

            <p
              className="
                mt-5
                text-lg
                leading-8
                text-gray-400
              "
            >
              Trabalhamos para levar aos nossos clientes uma gastronomia
              preparada com carinho, variedade e apresentação, seja em
              aniversários, confraternizações, eventos corporativos ou
              celebrações especiais.
            </p>

            <p
              className="
                mt-5
                text-lg
                leading-8
                text-gray-400
              "
            >
              Mais do que servir uma refeição, queremos fazer parte daqueles
              momentos que ficam na memória.
            </p>


            {/* DIFERENCIAIS */}

            <div className="mt-12 space-y-7">

              {/* ITEM 1 */}

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D4AF37]/30
                    bg-[#D4AF37]/5
                  "
                >
                  <Award
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#D4AF37]"
                  />
                </div>

                <div>

                  <h3 className="text-lg font-medium text-white">
                    Gastronomia com cuidado
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Sabores preparados para valorizar cada celebração.
                  </p>

                </div>

              </div>


              {/* ITEM 2 */}

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D4AF37]/30
                    bg-[#D4AF37]/5
                  "
                >
                  <HeartHandshake
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#D4AF37]"
                  />
                </div>

                <div>

                  <h3 className="text-lg font-medium text-white">
                    Atendimento com excelência
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Entendemos cada evento para oferecer uma experiência
                    personalizada.
                  </p>

                </div>

              </div>


              {/* ITEM 3 */}

              <div className="flex gap-5">

                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D4AF37]/30
                    bg-[#D4AF37]/5
                  "
                >
                  <UtensilsCrossed
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#D4AF37]"
                  />
                </div>

                <div>

                  <h3 className="text-lg font-medium text-white">
                    Variedade para cada ocasião
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Opções para aniversários, confraternizações, eventos
                    corporativos e celebrações.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}