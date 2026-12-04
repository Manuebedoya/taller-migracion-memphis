import { especialidades } from '../data/memphisData';
import EspecialidadCard from '../components/EspecialidadCard';

export default function EspecialidadesPage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#72EFDD] pt-20 pb-16 px-6 md:px-12 flex flex-col items-center justify-center">
      <svg className="absolute top-20 right-12 w-20 h-20 pointer-events-none hidden md:block" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="35" fill="#FFD600" stroke="#000" strokeWidth="4" />
        <circle cx="50" cy="50" r="15" fill="#72EFDD" stroke="#000" strokeWidth="4" />
      </svg>

      <svg className="absolute bottom-16 left-8 w-16 h-16 pointer-events-none hidden md:block" viewBox="0 0 80 80" fill="none">
        <rect
          x="15"
          y="15"
          width="50"
          height="50"
          fill="#FF4D6D"
          stroke="#000"
          strokeWidth="4"
          transform="rotate(15 40 40)"
        />
      </svg>

      <div className="max-w-6xl w-full relative z-10 flex flex-col gap-4 md:gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-black text-[#FFD600] font-black text-sm uppercase">02</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Áreas Médicas</h2>
            </div>
            <p className="font-bold text-xs sm:text-sm mt-1">
              Tecnología clínica y atención personalizada en cada consulta.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 bg-white border-2 border-black px-3 py-1.5 shadow-[4px_4px_0px_0px_#000]">
            <img
              src="https://images.unsplash.com/photo-1673865641073-4479f93a7776?auto=format&fit=crop&w=200&q=80"
              alt="Dra. Laura Méndez"
              className="w-9 h-9 rounded-full object-cover border-2 border-black"
            />
            <div className="leading-tight">
              <p className="font-black text-xs uppercase">Dra. Laura Méndez</p>
              <p className="font-bold text-[11px] text-neutral-600">Dirección Médica · +20 Especialistas</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {especialidades.map((esp) => (
            <EspecialidadCard key={esp.id} {...esp} />
          ))}
        </div>
      </div>
    </section>
  );
}