export const navLinks = [
  { id: '01', label: '01 Inicio', path: '/', bg: 'bg-[#FFD600]', text: 'text-black' },
  { id: '02', label: '02 Áreas', path: '/areas', bg: 'bg-[#72EFDD]', text: 'text-black' },
  { id: '03', label: '03 Equipo', path: '/equipo', bg: 'bg-[#C8B6FF]', text: 'text-black' },
  { id: '04', label: '04 Planes', path: '/planes', bg: 'bg-white', text: 'text-black' },
  { id: '05', label: '05 Clínica', path: '/clinica', bg: 'bg-[#80ED99]', text: 'text-black' },
  { id: '06', label: '06 Cita', path: '/cita', bg: 'bg-[#FF4D6D]', text: 'text-white' },
];

export const indicadoresInicio = [
  { valor: '24/7', etiqueta: '', bg: 'bg-white', text: 'text-black', dot: true },
  { valor: '+15', etiqueta: 'Áreas', bg: 'bg-[#C8B6FF]', text: 'text-black', dot: false },
  { valor: '15 min', etiqueta: 'Espera máx.', bg: 'bg-[#FF4D6D]', text: 'text-white', dot: false },
];

export const especialidades = [
  {
    id: 'cardiologia',
    titulo: 'Cardiología',
    descripcion: 'Electrocardiogramas, ecocardio y chequeo preventivo.',
    cardBg: 'bg-[#FF4D6D]',
    cardText: 'text-white',
    iconBg: 'bg-white rounded-full',
    tipoIcono: 'corazon',
  },
  {
    id: 'pediatria',
    titulo: 'Pediatría',
    descripcion: 'Control de crecimiento, vacunas y cuidado infantil.',
    cardBg: 'bg-[#FFD600]',
    cardText: 'text-black',
    iconBg: 'bg-white rounded-2xl rotate-3',
    tipoIcono: 'estrella',
  },
  {
    id: 'odontologia',
    titulo: 'Odontología',
    descripcion: 'Limpieza dental, ortodoncia y estética sin dolor.',
    cardBg: 'bg-[#FFFDF5]',
    cardText: 'text-black',
    iconBg: 'bg-[#72EFDD] rounded-full',
    tipoIcono: 'diente',
  },
  {
    id: 'laboratorio',
    titulo: 'Laboratorio',
    descripcion: 'Análisis clínicos con resultados digitales el mismo día.',
    cardBg: 'bg-[#C8B6FF]',
    cardText: 'text-black',
    iconBg: 'bg-[#FFD600] -rotate-3',
    tipoIcono: 'matraz',
  },
  {
    id: 'urgencias',
    titulo: 'Urgencias',
    descripcion: 'Atención rápida las 24 horas todos los días del año.',
    cardBg: 'bg-[#3A86FF]',
    cardText: 'text-white',
    iconBg: 'bg-white rounded-full',
    tipoIcono: 'cruz',
  },
  {
    id: 'oftalmologia',
    titulo: 'Oftalmología',
    descripcion: 'Examen visual completo y salud ocular avanzada.',
    cardBg: 'bg-[#80ED99]',
    cardText: 'text-black',
    iconBg: 'bg-white rounded-2xl',
    tipoIcono: 'ojo',
  },
];

export const equipoMedico = [
  {
    id: 'laura-mendez',
    nombre: 'Dra. Laura Méndez',
    especialidad: 'Cardiología Clínica',
    especialidadColor: 'text-[#FF4D6D]',
    experiencia: '12 años exp.',
    badgeBg: 'bg-[#FFD600]',
    imgBg: 'bg-[#72EFDD]',
    imagen: 'https://images.unsplash.com/photo-1673865641073-4479f93a7776?auto=format&fit=crop&w=700&q=80',
    descripcion: 'Especialista en diagnóstico cardiovascular no invasivo y prevención.',
  },
  {
    id: 'carlos-rivas',
    nombre: 'Dr. Carlos Rivas',
    especialidad: 'Medicina Interna',
    especialidadColor: 'text-[#3A86FF]',
    experiencia: '15 años exp.',
    badgeBg: 'bg-[#72EFDD]',
    imgBg: 'bg-[#FFD600]',
    imagen: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=700&q=80',
    descripcion: 'Atención integral de adultos y control de enfermedades crónicas.',
  },
  {
    id: 'sofia-torres',
    nombre: 'Dra. Sofía Torres',
    especialidad: 'Pediatría General',
    especialidadColor: 'text-[#38B000]',
    experiencia: '9 años exp.',
    badgeBg: 'bg-[#80ED99]',
    imgBg: 'bg-[#FF4D6D]',
    imagen: 'https://images.unsplash.com/photo-1666887360364-4919ae373fcb?auto=format&fit=crop&w=700&q=80',
    descripcion: 'Seguimiento infantil, vacunación y urgencias pediátricas.',
  },
];

export const planesSalud = [
  {
    id: 'esencial',
    nombre: 'Esencial',
    precio: '$29',
    cardBg: 'bg-[#72EFDD]',
    destacado: false,
    badgeBg: 'bg-white text-black',
    btnBg: 'bg-white text-black shadow-[4px_4px_0px_0px_#000]',
    btnTexto: 'Elegir Esencial',
    beneficios: [
      'Consultas generales ilimitadas',
      'Telemedicina 24/7',
      '20% dto. en laboratorio',
    ],
  },
  {
    id: 'familiar',
    nombre: 'Familiar',
    precio: '$59',
    cardBg: 'bg-[#FFD600] md:-translate-y-2 shadow-[8px_8px_0px_0px_#000]',
    destacado: true,
    badgeBg: 'bg-[#FF4D6D] text-white',
    btnBg: 'bg-black text-white shadow-[4px_4px_0px_0px_#FF4D6D]',
    btnTexto: 'Elegir Familiar',
    beneficios: [
      'Hasta 4 integrantes',
      'Pediatría y Odontología incluidas',
      'Urgencias 24H sin copago',
    ],
  },
  {
    id: 'preventivo',
    nombre: 'Preventivo+',
    precio: '$45',
    cardBg: 'bg-[#C8B6FF]',
    destacado: false,
    badgeBg: 'bg-white text-black',
    btnBg: 'bg-white text-black shadow-[4px_4px_0px_0px_#000]',
    btnTexto: 'Elegir Preventivo+',
    beneficios: [
      'Chequeo anual completo',
      'Cardiología y Oftalmología',
      'Análisis clínicos incluidos',
    ],
  },
];

export const bloquesTecnologia = [
  {
    id: 'resonancia',
    etiqueta: 'Imagen',
    etiquetaStyle: 'bg-[#FFD600] text-black',
    titulo: 'Resonancia 3T',
    descripcion: 'Alta definición en tiempo récord.',
  },
  {
    id: 'historial',
    etiqueta: 'App',
    etiquetaStyle: 'bg-[#72EFDD] text-black',
    titulo: 'Historial Cloud',
    descripcion: 'Tus recetas y estudios en tu móvil.',
  },
  {
    id: 'resultados',
    etiqueta: 'Lab',
    etiquetaStyle: 'bg-[#C8B6FF] text-black',
    titulo: 'Resultados Express',
    descripcion: 'Entrega digital en menos de 3 horas.',
  },
  {
    id: 'farmacia',
    etiqueta: '24H',
    etiquetaStyle: 'bg-[#FF4D6D] text-white',
    titulo: 'Farmacia Propia',
    descripcion: 'Surtido inmediato al salir de consulta.',
  },
];

export const horariosCita = [
  { hora: '09:00', bg: 'bg-[#72EFDD]' },
  { hora: '11:30', bg: 'bg-white' },
  { hora: '16:00', bg: 'bg-[#C8B6FF]' },
];

export const opcionesEspecialidad = [
  'Medicina General',
  'Cardiología',
  'Pediatría',
  'Odontología',
  'Laboratorio',
  'Oftalmología',
];