import { Link } from 'react-router-dom';

export default function PlanCard({
  nombre,
  precio,
  cardBg,
  destacado,
  badgeBg,
  btnBg,
  btnTexto,
  beneficios,
}) {
  return (
    <div
      className={`${cardBg} border-4 border-black p-5 ${
        destacado ? '' : 'shadow-[6px_6px_0px_0px_#000]'
      } flex flex-col justify-between gap-4`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className={`px-2.5 py-0.5 ${badgeBg} border-2 border-black font-black text-xs uppercase`}>
            {nombre}
          </span>
          {destacado && (
            <span className="px-2 py-0.5 bg-black text-[#FFD600] font-black text-[10px] uppercase">
              Popular
            </span>
          )}
        </div>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-4xl font-black">{precio}</span>
          <span className="font-bold text-xs uppercase">/ mes</span>
        </div>
        <ul className="mt-4 flex flex-col gap-2 text-xs font-bold">
          {beneficios.map((beneficio, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-3 h-3 bg-black inline-block"></span>
              {beneficio}
            </li>
          ))}
        </ul>
      </div>

      <Link
        to="/cita"
        className={`w-full py-2.5 ${btnBg} border-2 border-black font-black text-xs uppercase text-center hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all`}
      >
        {btnTexto}
      </Link>
    </div>
  );
}