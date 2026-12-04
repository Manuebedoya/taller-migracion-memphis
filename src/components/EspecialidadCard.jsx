export default function EspecialidadCard({
  titulo,
  descripcion,
  cardBg,
  cardText,
  iconBg,
  tipoIcono,
}) {
  const renderIcono = () => {
    switch (tipoIcono) {
      case 'corazon':
        return (
          <svg className="w-7 h-7 text-[#FF4D6D]" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              stroke="#000"
              strokeWidth="1.5"
            />
          </svg>
        );
      case 'estrella':
        return (
          <svg className="w-7 h-7 text-[#3A86FF]" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              stroke="#000"
              strokeWidth="1.5"
            />
          </svg>
        );
      case 'diente':
        return (
          <svg className="w-7 h-7 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path
              d="M7 4c-2.5 0-4 2-4 5 0 3 1.5 5 2 8 .5 2.5 1.5 4 2.5 4s1.5-2 2.5-4c.5-1 1.5-1 2 0 1 2 1.5 4 2.5 4s2-1.5 2.5-4c.5-3 2-5 2-8 0-3-1.5-5-4-5-1.5 0-2.5.8-3 1.5C11.5 4.8 10.5 4 7 4z"
              fill="#FFF"
            />
          </svg>
        );
      case 'matraz':
        return (
          <svg className="w-7 h-7 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
          </svg>
        );
      case 'cruz':
        return (
          <svg className="w-7 h-7 text-[#FF4D6D]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" stroke="#000" strokeWidth="1.5" />
          </svg>
        );
      case 'ojo':
        return (
          <svg className="w-7 h-7 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" fill="#FFD600" />
            <circle cx="12" cy="12" r="3" fill="#000" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`${cardBg} ${cardText} border-4 border-black p-4 md:p-5 shadow-[6px_6px_0px_0px_#000] hover:-translate-y-1 transition-transform flex flex-col items-center text-center gap-2`}
    >
      <div className={`w-12 h-12 ${iconBg} border-2 border-black flex items-center justify-center`}>
        {renderIcono()}
      </div>
      <h3 className="font-black text-sm md:text-base uppercase tracking-wide">{titulo}</h3>
      <p className="text-xs font-bold leading-snug hidden sm:block">{descripcion}</p>
    </div>
  );
}