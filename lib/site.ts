export const site = {
  name: "Punto & Encanto",
  tagline: "Taller online de amigurumis",
  students: "1.500",
  ratingScore: "4.9/5",
  guaranteeDays: 7,
  whatsappNumber: "573000000000",
  whatsappMessage:
    "Hola, quiero información del Taller de Amigurumis de Punto & Encanto.",
  hotmartUrl: "",

  // Configuración central de oferta (rellena priceCurrent y hotmartUrl al activar checkout directo)
  priceCurrent: "",
  priceCompare: "",
  currencyLabel: "USD",
  heroCtaTarget: "offer" as "offer" | "checkout",
  passUtmsToCheckout: true,

  countdown: {
    evergreenHours: 24,
  },

  fomoSpots: {
    enabled: true,
    initialSpots: 7,
    minSpots: 3,
    dropAfterMs: 45_000,
  },

  fomoToasts: {
    enabled: true,
    firstDelayMs: 9_000,
    intervalMs: 22_000,
    visibleMs: 5_500,
    items: [
      {
        name: "Camila",
        city: "Bogotá",
        action: "se inscribió al taller con los 8 bonos",
        time: "hace 4 min",
      },
      {
        name: "Valentina",
        city: "Quito",
        action: "aseguró su cupo de hoy",
        time: "hace 9 min",
      },
      {
        name: "Sofía",
        city: "Lima",
        action: "se unió a la Comunidad VIP",
        time: "hace 14 min",
      },
      {
        name: "Mariana",
        city: "CDMX",
        action: "se inscribió al taller desde cero",
        time: "hace 19 min",
      },
      {
        name: "Lucía",
        city: "Medellín",
        action: "desbloqueó los 8 bonos gratuitos",
        time: "hace 26 min",
      },
    ],
  },
};

const whatsappDigits = site.whatsappNumber.replace(/\D/g, "");

export const whatsappHref = whatsappDigits
  ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(site.whatsappMessage)}`
  : "";

export const enrollHref = site.hotmartUrl || whatsappHref || "#inscripcion";

export const isExternalEnroll = /^https?:\/\//.test(enrollHref);

export const hasDirectCheckout = Boolean(site.hotmartUrl);

export const hasExplicitPrice = Boolean(site.priceCurrent);
