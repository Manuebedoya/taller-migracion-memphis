export default function DoctorCard({
  nombre,
  especialidad,
  especialidadColor,
  experiencia,
  badgeBg,
  imgBg,
  imagen,
  descripcion,
}) {
  return (
    <div className="bg-[#FFFDF5] border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000] flex flex-col gap-3">
      <div className={`relative border-2 border-black overflow-hidden h-44 ${imgBg}`}>
        <img src={imagen} alt={nombre} className="w-full h-full object-cover" />
        <span
          className={`absolute bottom-2 left-2 px-2.5 py-0.5 ${badgeBg} border-2 border-black font-black text-[11px] uppercase`}
        >
          {experiencia}
        </span>
      </div>
      <div>
        <h3 className="font-black text-lg uppercase">{nombre}</h3>
        <p className={`font-bold text-xs ${especialidadColor} uppercase`}>{especialidad}</p>
        <p className="text-xs font-medium text-neutral-700 mt-1">{descripcion}</p>
      </div>
    </div>
  );
}