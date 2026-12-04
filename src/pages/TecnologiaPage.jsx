import { bloquesTecnologia } from '../data/memphisData';

export default function TecnologiaPage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#80ED99] pt-20 pb-16 px-6 md:px-12 flex items-center justify-center">
      <svg className="absolute bottom-16 right-8 w-20 h-20 pointer-events-none hidden md:block" viewBox="0 0 80 80" fill="none">
        <rect
          x="15"
          y="15"
          width="50"
          height="50"
          fill="#FFD600"
          stroke="#000"
          strokeWidth="4"
          transform="rotate(12 40 40)"
        />
      </svg>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        <div className="lg:col-span-6">
          <div className="bg-[#FFFDF5] border-4 border-black p-4 shadow-[8px_8px_0px_0px_#000]">
            <div className="relative border-2 border-black overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=900&q=80"
                alt="Tecnología médica moderna"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 bg-[#FF4D6D] text-white border-2 border-black font-black text-xs uppercase shadow-[3px_3px_0px_0px_#000]">
                Equipamiento 2026
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-black text-sm uppercase">Salas Digitales</span>
              <span className="font-bold text-xs bg-[#FFD600] border-2 border-black px-2.5 py-0.5">
                Certificación ISO
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-black text-[#80ED99] font-black text-sm uppercase">05</span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Clínica Inteligente</h2>
          </div>
          <p className="font-bold text-xs sm:text-sm">
            Infraestructura diseñada para darte diagnósticos precisos en minutos.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {bloquesTecnologia.map((bloque) => (
              <div
                key={bloque.id}
                className="bg-[#FFFDF5] border-4 border-black p-4 shadow-[4px_4px_0px_0px_#000]"
              >
                <span
                  className={`inline-block px-2 py-0.5 ${bloque.etiquetaStyle} border border-black font-black text-[10px] uppercase mb-2`}
                >
                  {bloque.etiqueta}
                </span>
                <h3 className="font-black text-sm uppercase">{bloque.titulo}</h3>
                <p className="text-xs font-medium text-neutral-700 mt-1">{bloque.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}