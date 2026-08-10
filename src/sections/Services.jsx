import aniversarios from "../assets/events/aniversarios.jpg";
import casamentos from "../assets/events/casamentos.jpg";
import corporativos from "../assets/events/corporativos.jpg";
import confraternizacoes from "../assets/events/confraternizacoes.jpg";

export default function Services() {
  return (
    <section
      id="eventos"
      className="w-full bg-[#080808] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* TÍTULO */}

        <div className="mx-auto mb-20 max-w-4xl text-center">

          <span className="text-sm uppercase tracking-[6px] text-[#D4AF37]">
            Nossos Eventos
          </span>

          <h2
            className="mt-5 text-4xl leading-tight text-white md:text-5xl lg:text-6xl"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Criamos experiências para cada ocasião.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Cada celebração recebe um planejamento exclusivo, proporcionando
            elegância, sofisticação e momentos inesquecíveis para você e seus
            convidados.
          </p>

        </div>


        {/* GALERIA DE EVENTOS */}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">


          {/* CASAMENTOS */}

          <div className="group relative h-[480px] overflow-hidden rounded-[30px]">

            <img
              src={casamentos}
              alt="Casamentos"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

          </div>


          {/* ANIVERSÁRIOS */}

          <div className="group relative h-[480px] overflow-hidden rounded-[30px]">

            <img
              src={aniversarios}
              alt="Aniversários"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

          </div>


          {/* CORPORATIVOS */}

          <div className="group relative h-[480px] overflow-hidden rounded-[30px]">

            <img
              src={corporativos}
              alt="Eventos corporativos"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

          </div>


          {/* CONFRATERNIZAÇÕES */}

          <div className="group relative h-[480px] overflow-hidden rounded-[30px]">

            <img
              src={confraternizacoes}
              alt="Confraternizações"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

          </div>

        </div>

      </div>
    </section>
  );
}