export type IconName =
  | "book"
  | "box"
  | "calculator"
  | "droplets"
  | "flame"
  | "heart"
  | "instagram"
  | "mail"
  | "monitor"
  | "palette"
  | "play"
  | "recycle"
  | "sparkles"
  | "store"
  | "timer"
  | "trending"
  | "users";

export const stats: {
  value: string;
  target?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}[] = [
  {
    value: "+1.500",
    target: 1500,
    prefix: "+",
    label: "alumnas en el taller",
  },
  {
    value: "12+",
    target: 12,
    suffix: "+",
    label: "diseños y técnicas",
  },
  {
    value: "8",
    target: 8,
    label: "bonos incluidos hoy",
  },
  {
    value: "24/7",
    label: "acceso de por vida",
  },
];

export const heroPillars: {
  title: string;
  subtitle: string;
  icon: IconName;
  highlight?: boolean;
  badge?: string;
}[] = [
  {
    title: "Desde nivel cero",
    subtitle: "Empiezas por cómo tomar la aguja y el hilo, sin experiencia.",
    icon: "palette",
  },
  {
    title: "A tu ritmo, de por vida",
    subtitle: "Clases cortas 24/7 para pausar, repetir y avanzar sin presión.",
    icon: "play",
  },
  {
    title: "Acabados profesionales",
    subtitle: "Tensión pareja, uniones limpias y expresiones con carácter.",
    icon: "sparkles",
  },
  {
    title: "Comunidad VIP incluida",
    subtitle: "Acompañamiento real para resolver dudas y mostrar tus avances.",
    icon: "users",
    highlight: true,
    badge: "ACOMPAÑAMIENTO",
  },
];

export const forWho: string[] = [
  "No tienes trabajo o el dinero ya no alcanza a fin de mes y necesitas generar ingresos reales desde casa.",
  "Estás cansada de depender de un solo sueldo o pedir dinero para tus gastos y quieres tu propia fuente de ingresos.",
  "Ya intentaste aprender con tutoriales sueltos, pero te frustras porque las piezas quedan desiguales o te trabas a mitad del camino.",
  "Quieres emprender sin endeudarte ni pagar un local: solo hilos, aguja y un método claro para vender por encargos.",
  "Nunca has tejido un amigurumi y buscas una habilidad rentable que además te dé paz mental y orgullo.",
];

export const notForWho: string[] = [
  "No es una colección desordenada de videos sin orden ni explicación.",
  "No necesitas tener experiencia previa ni comprar materiales costosos antes de entrar.",
  "No promete resultados mágicos sin practicar: funciona porque te guía paso a paso.",
];

export const methodSteps: {
  step: string;
  title: string;
  text: string;
  result: string;
  icon: IconName;
}[] = [
  {
    step: "01",
    title: "Domina la base y la tensión",
    text: "Aprendes a elegir materiales, sujetar la aguja, tejer los puntos clave y leer patrones sin adivinar.",
    result: "Pierdes el miedo al inicio y logras puntos parejos.",
    icon: "palette",
  },
  {
    step: "02",
    title: "Da forma, carácter y acabados",
    text: "Construyes cuerpos, cabezas y extremidades con aumentos y disminuciones invisibles, relleno firme y rostros expresivos.",
    result: "Terminas tus primeras piezas con acabado limpio y resistente.",
    icon: "sparkles",
  },
  {
    step: "03",
    title: "Crea tu colección y ponle precio",
    text: "Adaptas diseños propios, fotografías con luz natural y calculas costos para regalar o vender con seguridad.",
    result: "Pasas de un hobby a un oficio que puedes monetizar.",
    icon: "store",
  },
];

export const reasons: {
  title: string;
  text: string;
  icon: IconName;
}[] = [
  {
    title: "Bases que se entienden",
    text: "Empiezas por puntos, tensión y lectura de patrones con clases cortas y repetibles.",
    icon: "palette",
  },
  {
    title: "Práctica guiada",
    text: "Cada módulo termina en una pieza y una técnica que puedes repetir sin depender de tutoriales sueltos.",
    icon: "play",
  },
  {
    title: "Acabados que se notan",
    text: "Aprendes uniones, relleno, caras y detalles para que tus amigurumis se vean limpios y resistentes.",
    icon: "sparkles",
  },
  {
    title: "Mirada comercial",
    text: "Calculas costos, fotografías y presentas tus piezas para regalarlas, venderlas o tomar encargos.",
    icon: "store",
  },
];

export const modules: { title: string; text: string; items: string[] }[] = [
  {
    title: "Materiales y puntos base",
    text: "Empiezas por lo esencial, con calma y sin saltarte pasos.",
    items: [
      "Hilos, agujas y herramientas",
      "Punto enano, cadena y medios puntos",
      "Cómo sujetar la aguja y el hilo",
    ],
  },
  {
    title: "Lectura de patrones y tensión",
    text: "El secreto para que tus piezas salgan parejas y del tamaño que esperas.",
    items: [
      "Cómo leer un patrón paso a paso",
      "Tensión, vueltas y marcadores",
      "Errores comunes y cómo corregirlos",
    ],
  },
  {
    title: "Cuerpo, aumentos y disminuciones",
    text: "Das forma a tus primeros amigurumis y aprendes a armar cada parte.",
    items: [
      "Aumentos y disminuciones invisibles",
      "Cuerpos, cabezas y extremidades",
      "Unión y relleno de las piezas",
    ],
  },
  {
    title: "Caras, detalles y acabados",
    text: "Lo que convierte un muñeco tejido en un personaje con personalidad.",
    items: [
      "Ojos, hocicos y bordado",
      "Expresiones y detalles finales",
      "Acabados limpios y resistentes",
    ],
  },
  {
    title: "Diseño propio, fotos y venta",
    text: "Creas variaciones, presentas tus piezas y calculas un precio justo.",
    items: [
      "Cómo adaptar un diseño base",
      "Fotografía con luz natural",
      "Costos, precios y encargos",
    ],
  },
];

export const designs = [
  "Osito",
  "Conejita",
  "Dinosaurio",
  "Monstruo",
  "Llavero",
  "Flor",
  "Bolso",
  "Nube",
  "Estrella",
  "Pulpo",
  "Zorro",
  "Panda",
];

export const bonuses: {
  title: string;
  text: string;
  icon: IconName;
  badge?: string;
  wide?: boolean;
  highlight?: boolean;
}[] = [
  {
    title: "Guía de puntos perfectos",
    text: "Guía visual para lograr piezas parejas, bien formadas y con acabados que se ven profesionales.",
    icon: "sparkles",
    badge: "HOY GRATIS",
    wide: true,
  },
  {
    title: "Limpieza PRO",
    text: "Cómo lavar, cuidar y mantener tus piezas e insumos para que duren más.",
    icon: "droplets",
    badge: "HOY GRATIS",
  },
  {
    title: "Almacenamiento inteligente",
    text: "Organiza hilos, agujas y piezas terminadas sin enredos ni pérdidas.",
    icon: "box",
    badge: "HOY GRATIS",
  },
  {
    title: "Libro digital de amigurumis",
    text: "Patrones y proyectos extra para seguir tejiendo después del taller.",
    icon: "book",
    badge: "HOY GRATIS",
  },
  {
    title: "Calculadora de costos",
    text: "Calcula materiales, tiempo y margen para poner precios con seguridad.",
    icon: "calculator",
    badge: "HOY GRATIS",
  },
  {
    title: "Instapower",
    text: "Tu tienda virtual en Instagram: exhibe, cuenta tu historia y vende por mensajes.",
    icon: "instagram",
    badge: "HOY GRATIS",
  },
  {
    title: "Proveedores confiables",
    text: "Lista de proveedores por país para comprar insumos seguros y económicos.",
    icon: "store",
    badge: "HOY GRATIS",
  },
  {
    title: "Comunidad VIP",
    text: "Espacio privado para compartir avances, resolver dudas y recibir retroalimentación de otras alumnas y del equipo.",
    icon: "users",
    badge: "INCLUIDO",
    wide: true,
    highlight: true,
  },
];

export const access: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Llega a tu correo",
    text: "Después de confirmar el pago, recibes el acceso al taller por email.",
    icon: "mail",
  },
  {
    title: "A tu ritmo, 24/7",
    text: "Mira las clases cuando quieras, las veces que necesites.",
    icon: "play",
  },
  {
    title: "Acceso de por vida",
    text: "El contenido queda disponible sin fecha de caducidad.",
    icon: "heart",
  },
  {
    title: "En tus dispositivos",
    text: "Celular, tablet, computador y Smart TV.",
    icon: "monitor",
  },
];

export const writtenTestimonials: {
  initial: string;
  name: string;
  city: string;
  quote: string;
  time: string;
}[] = [
  {
    initial: "C",
    name: "Carolina M.",
    city: "Bogotá",
    quote:
      "Llevaba meses sin conseguir trabajo y me daba miedo empezar de cero. En dos semanas ya tenía mi primer dinosaurio listo y hoy vendo encargos desde casa sin descuidar a mi familia.",
    time: "18:24",
  },
  {
    initial: "A",
    name: "Andrea R.",
    city: "Quito",
    quote:
      "Antes perdía horas en YouTube y todo quedaba chueco; sentía que no servía para esto. Aquí entendí la tensión desde la primera semana y recuperé la inversión con mis primeros pedidos.",
    time: "19:05",
  },
  {
    initial: "P",
    name: "Paola G.",
    city: "Lima",
    quote:
      "El dinero no me alcanzaba y necesitaba un ingreso extra urgente. Con la calculadora de costos y la guía de Instagram vendí mis primeros encargos entre amigas y vecinas en menos de un mes.",
    time: "20:11",
  },
  {
    initial: "M",
    name: "Marcela T.",
    city: "CDMX",
    quote:
      "Empecé sin saber agarrar una aguja y pensando que ya era tarde para emprender. Lo veo desde el celular en las noches y hoy tengo clientes que me piden regalos personalizados cada semana.",
    time: "21:02",
  },
];

export const offerChecklist: { label: string; tag: string }[] = [
  { label: "Taller online completo (5 módulos paso a paso)", tag: "Incluido" },
  { label: "Más de 12 diseños y técnicas explicadas desde cero", tag: "Incluido" },
  { label: "8 bonos exclusivos (guías, libro, calculadora, Instapower)", tag: "Hoy gratis" },
  { label: "Comunidad VIP privada para resolver dudas", tag: "Incluido" },
  { label: "Lista de proveedores confiables por país", tag: "Hoy gratis" },
  { label: "Acceso inmediato 24/7 de por vida + Certificado", tag: "Incluido" },
];

export const faqs = [
  {
    question: "¿Cómo accederé al taller?",
    answer:
      "Después de la confirmación del pago, recibirás el acceso al correo electrónico que registres. Desde ahí puedes entrar al contenido las 24 horas del día.",
  },
  {
    question: "¿Puedo participar si nunca he tejido?",
    answer:
      "Sí. El taller empieza desde los fundamentos básicos: materiales, puntos y tensión. No necesitas experiencia previa para comenzar.",
  },
  {
    question: "¿Necesito comprar materiales caros antes de empezar?",
    answer:
      "No. En el primer módulo te enseñamos exactamente qué hilos, agujas y relleno básico necesitas, además de la lista de proveedores confiables por país para comprar sin gastar de más.",
  },
  {
    question: "¿Tengo garantía?",
    answer:
      "Sí. Tienes 7 días desde la compra para probar el taller. Si consideras que no cumple o no supera tus expectativas, puedes solicitar la devolución del dinero dentro de ese período.",
  },
  {
    question: "¿Cuánto tiempo tendré acceso?",
    answer:
      "El acceso es de por vida. Puedes ver el contenido las 24 horas del día, los 7 días de la semana, a tu ritmo.",
  },
  {
    question: "¿El taller incluye certificado?",
    answer:
      "Sí. Al completar el programa recibes un certificado de finalización de Punto & Encanto que respalda tu formación en crochet y amigurumis.",
  },
  {
    question: "¿Puedo verlo desde el celular?",
    answer:
      "Sí. El taller se puede ver desde celular, tablet, computador, Smart TV y otros dispositivos compatibles.",
  },
  {
    question: "¿Cuál es el precio en mi moneda?",
    answer:
      "El valor se muestra en la página de pago en la moneda correspondiente a tu país. Si prefieres, te compartimos el enlace y el precio por WhatsApp.",
  },
  {
    question: "¿Cómo se resuelven mis dudas?",
    answer:
      "Con el acceso a la comunidad VIP, donde puedes compartir avances, hacer preguntas y recibir retroalimentación de otras alumnas y del equipo del taller.",
  },
];

export const testimonials = [
  {
    id: "testimonio-uno",
    src: "/videos/testimonio-uno-web.mp4",
    poster: "/images/testimonio-uno-poster.webp",
    duration: "0:47",
    title: "Su primera pieza",
    alt: "Alumna del taller sosteniendo un amigurumi turquesa con cabello lila",
  },
  {
    id: "testimonio-dos",
    src: "/videos/testimonio-dos-web.mp4",
    poster: "/images/testimonio-dos-poster.webp",
    duration: "0:49",
    title: "Empezó desde cero",
    alt: "Alumna del taller tejiendo un amigurumi azul con aguja de crochet",
  },
];
