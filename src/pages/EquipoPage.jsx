import { equipoMedico } from '../data/memphisData';
import DoctorCard from '../components/DoctorCard';

export default function EquipoPage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#C8B6FF] pt-20 pb-16 px-6 md:px-12 flex flex-col items-center justify-center">
      <svg className="absolute top-20 left-8 w-20 h-10 pointer-events-none hidden md:block" viewBox="0 0 120 40" fill="none">
        <path
          d="M5 30 L20 10 L35 30 L50 10 L65 30 L80 10 L95 30 L110 10"
          stroke="#000"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="absolute bottom-16 right-10 w-16 h-16 pointer-events-none hidden md:block" viewBox="0 0 80 80" fill="none">
        <polygon points="40,8 72,68 8,68" fill="#FFD600" stroke="#000" strokeWidth="4" />
      </svg>

      <div className="max-w-6xl w-full relative z-10 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-black text-[#FFD600] font-black text-sm uppercase">03</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">Equipo Médico</h2>
            </div>
            <p className="font-bold text-xs sm:text-sm mt-1">
              Especialistas certificados con trato cercano y tecnología de punta.
            </p>
          </div>
          <span className="hidden sm:inline-block px-4 py-1.5 bg-[#FFD600] border-2 border-black font-black text-xs uppercase shadow-[4px_4px_0px_0px_#000] rotate-2">
            +20 Doctores
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {equipoMedico.map((doctor) => (
            <DoctorCard key={doctor.id} {...doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}