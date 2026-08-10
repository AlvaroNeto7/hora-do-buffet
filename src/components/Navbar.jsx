import { FaWhatsapp } from "react-icons/fa";
import logoPremium from "../assets/images/logo-premium.png";

export default function Navbar() {
  const whatsappMessage = encodeURIComponent(
    "Olá! Encontrei o site da Hora do Buffet e gostaria de solicitar um orçamento para meu evento."
  );

  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <nav
        className="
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
          px-8
          backdrop-blur-2xl
          shadow-[0_10px_35px_rgba(0,0,0,.45)]
          lg:px-10
        "
      >
        {/* =========================
            MARCA
        ========================== */}

        <div className="flex items-center">
  <img
    src={logoPremium}
    alt="Hora do Buffet"
    className="
      h-[68px]
      w-[68px]
      object-contain
      drop-shadow-[0_0_15px_rgba(212,175,55,.25)]
      transition-transform
      duration-300
      hover:scale-105
    "
  />
</div>

        {/* =========================
            MENU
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
            WHATSAPP
        ========================== */}

        <a
          href={`https://wa.me/5581986252730?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale pelo WhatsApp"
          className="
            group
            flex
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

          <span className="hidden font-semibold sm:block">
            WhatsApp
          </span>
        </a>
      </nav>
    </header>
  );
}