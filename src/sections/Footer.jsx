import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const whatsappMessage = encodeURIComponent(
    "Olá! Conheci a Hora do Buffet pelo site e gostaria de saber mais sobre os serviços."
  );

  return (
    <footer className="border-t border-white/10 bg-[#050505]">

      {/* PARTE PRINCIPAL */}

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* MARCA */}

          <div className="lg:col-span-2">

            <h2
              className="text-4xl text-[#D4AF37]"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
               Hora do Buffet
            </h2>

            <p className="mt-2 text-[10px] uppercase tracking-[5px] text-white/50">
              Eventos & Experiências
            </p>

            <p className="mt-7 max-w-md text-sm leading-7 text-gray-500">
              Desde 2019, transformando celebrações em experiências
              especiais através da gastronomia, do cuidado e excelência no
              atendimento.
            </p>

            {/* REDES */}

            <div className="mt-7 flex items-center gap-4">

              <a
                href="https://www.instagram.com/horadobuffet1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  text-gray-400
                  transition-all
                  duration-300
                  hover:border-[#D4AF37]
                  hover:text-[#D4AF37]
                "
              >
                <FaInstagram size={19} />
              </a>

              <a
                href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  text-gray-400
                  transition-all
                  duration-300
                  hover:border-[#D4AF37]
                  hover:text-[#D4AF37]
                "
              >
                <FaWhatsapp size={19} />
              </a>

            </div>

          </div>

          {/* NAVEGAÇÃO */}

          <div>

            <h3 className="text-sm uppercase tracking-[3px] text-[#D4AF37]">
              Navegação
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-gray-500">

              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-white"
                >
                  Início
                </a>
              </li>

              <li>
                <a
                  href="#sobre"
                  className="transition-colors hover:text-white"
                >
                  Sobre
                </a>
              </li>

              <li>
                <a
                  href="#eventos"
                  className="transition-colors hover:text-white"
                >
                  Eventos
                </a>
              </li>

              <li>
                <a
                  href="#galeria"
                  className="transition-colors hover:text-white"
                >
                  Gastronomia
                </a>
              </li>

              <li>
                <a
                  href="#depoimentos"
                  className="transition-colors hover:text-white"
                >
                  Depoimentos
                </a>
              </li>

              <li>
                <a
                  href="#contato"
                  className="transition-colors hover:text-white"
                >
                  Contato
                </a>
              </li>

            </ul>

          </div>

          {/* CONTATO */}

          <div>

            <h3 className="text-sm uppercase tracking-[3px] text-[#D4AF37]">
              Fale conosco
            </h3>

            <div className="mt-6 space-y-5 text-sm text-gray-500">

              <div>
                <p className="text-xs uppercase tracking-[2px] text-gray-600">
                  WhatsApp
                </p>

                <a
                  href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block transition-colors hover:text-[#D4AF37]"
                >
                  (81) 98625-2730
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[2px] text-gray-600">
                  Atendimento
                </p>

                <p className="mt-1">
                  Solicite seu orçamento pelo WhatsApp.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* BARRA INFERIOR */}

      <div className="border-t border-white/10">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            gap-3
            px-6
            py-6
            text-center
            text-xs
            text-gray-600
            md:flex-row
            md:items-center
            md:justify-between
            md:text-left
          "
        >

          <p>
            © {new Date().getFullYear()} A Hora do Buffet. Todos os direitos
            reservados.
          </p>

          <p>
            Desde 2019 • Eventos & Experiências
          </p>

        </div>

      </div>

    </footer>
  );
}