import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Menu, X } from "lucide-react";
import logoPremium from "../assets/images/logo-premium.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappMessage = encodeURIComponent(
    "Olá! Encontrei o site da Hora do Buffet e gostaria de solicitar um orçamento para meu evento."
  );

  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <nav
        className="
          relative
          mx-auto
          mt-2
          flex
          h-[82px]
          w-[92%]
          max-w-7xl
          items-center
          justify-between
          rounded-full
          border
          border-white/10
          bg-black/45
          px-5
          backdrop-blur-2xl
          shadow-[0_10px_35px_rgba(0,0,0,.45)]
          lg:px-10
        "
      >

        {/* =========================
            MARCA
        ========================== */}

        <div className="flex items-center">
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            aria-label="Ir para o início"
          >
            <img
              src={logoPremium}
              alt="Hora do Buffet"
              className="
                h-[62px]
                w-[62px]
                object-contain
                drop-shadow-[0_0_15px_rgba(212,175,55,.25)]
                transition-transform
                duration-300
                hover:scale-105
                sm:h-[68px]
                sm:w-[68px]
              "
            />
          </a>
        </div>


        {/* =========================
            MENU DESKTOP
        ========================== */}

        <ul
          className="
            hidden
            items-center
            gap-8
            text-[14px]
            uppercase
            tracking-[2px]
            text-white
            lg:flex
            xl:gap-10
          "
        >

          {/* INÍCIO */}

          <li>
            <a
              href="#"
              className="
                relative
                transition-all
                duration-300
                hover:text-[#D4AF37]
                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#D4AF37]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Início
            </a>
          </li>


          {/* SOBRE */}

          <li>
            <a
              href="#sobre"
              className="
                relative
                transition-all
                duration-300
                hover:text-[#D4AF37]
                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#D4AF37]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Sobre
            </a>
          </li>


          {/* EVENTOS */}

          <li>
            <a
              href="#eventos"
              className="
                relative
                transition-all
                duration-300
                hover:text-[#D4AF37]
                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#D4AF37]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Eventos
            </a>
          </li>


          {/* GASTRONOMIA */}

          <li>
            <a
              href="#gastronomia"
              className="
                relative
                transition-all
                duration-300
                hover:text-[#D4AF37]
                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#D4AF37]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Gastronomia
            </a>
          </li>


          {/* CONTATO */}

          <li>
            <a
              href="#contato"
              className="
                relative
                transition-all
                duration-300
                hover:text-[#D4AF37]
                after:absolute
                after:-bottom-2
                after:left-0
                after:h-[2px]
                after:w-0
                after:bg-[#D4AF37]
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              Contato
            </a>
          </li>

        </ul>


        {/* =========================
            WHATSAPP DESKTOP
        ========================== */}

        <a
          href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale pelo WhatsApp"
          className="
            group
            hidden
            items-center
            gap-3
            rounded-full
            border
            border-[#D4AF37]/40
            bg-black/60
            px-4
            py-3
            text-white
            transition-all
            duration-300
            hover:scale-105
            hover:border-[#D4AF37]
            hover:shadow-[0_0_30px_rgba(212,175,55,.25)]
            lg:flex
          "
        >

          <FaWhatsapp
            size={25}
            className="
              text-[#25D366]
              transition-transform
              duration-300
              group-hover:scale-110
            "
          />

          <span className="font-semibold">
            WhatsApp
          </span>

        </a>


        {/* =========================
            BOTÃO MENU MOBILE
        ========================== */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-[#D4AF37]/40
            bg-black/60
            text-[#D4AF37]
            transition-all
            duration-300
            hover:border-[#D4AF37]
            hover:bg-[#D4AF37]/10
            lg:hidden
          "
        >

          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}

        </button>


        {/* =========================
            MENU MOBILE
        ========================== */}

        {menuOpen && (
          <div
            className="
              absolute
              left-0
              right-0
              top-[92px]
              rounded-[28px]
              border
              border-[#D4AF37]/20
              bg-black/95
              p-6
              shadow-[0_20px_50px_rgba(0,0,0,.65)]
              backdrop-blur-2xl
              lg:hidden
            "
          >

            <div className="flex flex-col">


              {/* INÍCIO */}

              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="
                  border-b
                  border-white/10
                  py-4
                  text-center
                  text-sm
                  uppercase
                  tracking-[3px]
                  text-white
                  transition-colors
                  duration-300
                  hover:text-[#D4AF37]
                "
              >
                Início
              </a>


              {/* SOBRE */}

              <a
                href="#sobre"
                onClick={() => setMenuOpen(false)}
                className="
                  border-b
                  border-white/10
                  py-4
                  text-center
                  text-sm
                  uppercase
                  tracking-[3px]
                  text-white
                  transition-colors
                  duration-300
                  hover:text-[#D4AF37]
                "
              >
                Sobre
              </a>


              {/* EVENTOS */}

              <a
                href="#eventos"
                onClick={() => setMenuOpen(false)}
                className="
                  border-b
                  border-white/10
                  py-4
                  text-center
                  text-sm
                  uppercase
                  tracking-[3px]
                  text-white
                  transition-colors
                  duration-300
                  hover:text-[#D4AF37]
                "
              >
                Eventos
              </a>


              {/* GASTRONOMIA */}

              <a
                href="#gastronomia"
                onClick={() => setMenuOpen(false)}
                className="
                  border-b
                  border-white/10
                  py-4
                  text-center
                  text-sm
                  uppercase
                  tracking-[3px]
                  text-white
                  transition-colors
                  duration-300
                  hover:text-[#D4AF37]
                "
              >
                Gastronomia
              </a>


              {/* CONTATO */}

              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="
                  py-4
                  text-center
                  text-sm
                  uppercase
                  tracking-[3px]
                  text-white
                  transition-colors
                  duration-300
                  hover:text-[#D4AF37]
                "
              >
                Contato
              </a>


              {/* WHATSAPP MOBILE */}

              <a
                href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="
                  mt-5
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  border
                  border-[#D4AF37]/40
                  bg-[#D4AF37]/10
                  py-4
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[2px]
                  text-white
                  transition-all
                  duration-300
                  hover:border-[#D4AF37]
                  hover:bg-[#D4AF37]/20
                "
              >

                <FaWhatsapp
                  size={22}
                  className="text-[#25D366]"
                />

                WhatsApp

              </a>

            </div>

          </div>
        )}

      </nav>
    </header>
  );
}