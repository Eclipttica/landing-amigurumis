"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Camera,
  Check,
  CheckCheck,
  Droplets,
  Flame,
  Heart,
  Lock,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Package,
  Palette,
  Play,
  Plus,
  Recycle,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Timer,
  TrendingUp,
  Users,
  VolumeX,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  access,
  bonuses,
  designs,
  faqs,
  forWho,
  heroPillars,
  methodSteps,
  modules,
  notForWho,
  offerChecklist,
  stats,
  testimonials,
  writtenTestimonials,
  type IconName,
} from "@/lib/course";
import {
  hasDirectCheckout,
  hasExplicitPrice,
  isExternalEnroll,
  site,
  whatsappHref,
} from "@/lib/site";
import { useConversionState } from "@/lib/use-conversion";
import { AmbientVideo } from "./ambient-video";
import { FloatingCta } from "./floating-cta";
import { Modal } from "./modal";
import { Thread, YarnMark } from "./yarn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const icons = {
  book: BookOpen,
  box: Package,
  calculator: Calculator,
  droplets: Droplets,
  flame: Flame,
  heart: Heart,
  instagram: Camera,
  mail: Mail,
  monitor: MonitorSmartphone,
  palette: Palette,
  play: Play,
  recycle: Recycle,
  sparkles: Sparkles,
  store: Store,
  timer: Timer,
  trending: TrendingUp,
  users: Users,
} satisfies Record<IconName, typeof Sparkles>;

const externalLink = isExternalEnroll
  ? { target: "_blank", rel: "noopener noreferrer" }
  : {};

const craftPieces = [
  {
    image: "/images/proyecto-monstruo.webp",
    alt: "Amigurumi monstruo turquesa con cabello lila sobre un bolso tejido",
    title: "Monstruo",
    note: "Color y personalidad",
  },
  {
    image: "/images/proyecto-bolso.webp",
    alt: "Bolso tejido en color café con amigurumis azul y verde dentro",
    title: "Bolso",
    note: "Piezas para llevar contigo",
  },
  {
    image: "/images/proyecto-dinosaurio.webp",
    alt: "Dinosaurio azul tejido a crochet sostenido entre las manos",
    title: "Dinosaurio",
    note: "Un regalo que se recuerda",
  },
];

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const Component = icons[name];
  return <Component size={size} strokeWidth={1.6} aria-hidden="true" />;
}

function AnimatedStat({
  value,
  target,
  prefix = "",
  suffix = "",
  reducedMotion,
}: {
  value: string;
  target?: number;
  prefix?: string;
  suffix?: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!target || reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          const formatted =
            target >= 1000
              ? current.toLocaleString("es-CO")
              : String(current);
          setDisplay(`${prefix}${formatted}${suffix}`);
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, target, prefix, suffix, reducedMotion]);

  const shown = !target || reducedMotion ? value : display;
  return <strong ref={ref}>{shown}</strong>;
}

export function Landing({ availableVideos }: { availableVideos: string[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const topbarRef = useRef<HTMLElement>(null);
  const [openModules, setOpenModules] = useState<number[]>([0]);
  const [selectedTestimonial, setSelectedTestimonial] = useState<number | null>(
    null,
  );
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [activeToast, setActiveToast] = useState<number | null>(null);
  const [toastDismissed, setToastDismissed] = useState(false);

  const { reducedMotion, countdown, spotsLeft, checkoutHref } =
    useConversionState();

  const upperCtaHref =
    site.heroCtaTarget === "offer" ? "#inscripcion" : checkoutHref;
  const upperCtaExternal =
    site.heroCtaTarget === "offer" ? {} : externalLink;

  const allModulesOpen = openModules.length === modules.length;

  const toggleAllModules = () => {
    setOpenModules(
      allModulesOpen ? [0] : modules.map((_, index) => index),
    );
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  const toggleModule = (index: number, open: boolean) => {
    setOpenModules((prev) => {
      if (open) {
        return prev.includes(index) ? prev : [...prev, index];
      }
      return prev.filter((item) => item !== index);
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  // Measure sticky top bar height -> --topbar-h for anchor offset & mobile toasts
  useEffect(() => {
    const bar = topbarRef.current;
    if (!bar) return;
    const setHeight = () => {
      document.documentElement.style.setProperty(
        "--topbar-h",
        `${Math.ceil(bar.getBoundingClientRect().height)}px`,
      );
    };
    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  // Subtle social proof toasts (respects reducedMotion and dismiss)
  useEffect(() => {
    if (
      !site.fomoToasts.enabled ||
      reducedMotion ||
      toastDismissed ||
      site.fomoToasts.items.length === 0
    ) {
      return;
    }

    let currentIndex = 0;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let intervalTimer: ReturnType<typeof setInterval> | undefined;

    const showNext = () => {
      setActiveToast(currentIndex % site.fomoToasts.items.length);
      currentIndex += 1;
      hideTimer = setTimeout(() => {
        setActiveToast(null);
      }, site.fomoToasts.visibleMs);
    };

    const startTimer = setTimeout(() => {
      showNext();
      intervalTimer = setInterval(showNext, site.fomoToasts.intervalMs);
    }, site.fomoToasts.firstDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (intervalTimer) clearInterval(intervalTimer);
    };
  }, [reducedMotion, toastDismissed]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".hero-top > *", {
            y: -14,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
          })
          .from(
            ".hero-title__line > span",
            { yPercent: 110, duration: 1.05, stagger: 0.12 },
            0.05,
          )
          .from(".hero-lead", { y: 18, autoAlpha: 0, duration: 0.75 }, 0.45)
          .from(
            ".hero-actions > *",
            { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.08 },
            0.58,
          )
          .from(".hero-trust", { y: 14, autoAlpha: 0, duration: 0.7 }, 0.72)
          .from(
            ".hero-visual",
            { y: 26, autoAlpha: 0, scale: 0.97, duration: 1 },
            0.25,
          );

        gsap.to(".hero-visual", {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        gsap.utils.toArray<SVGPathElement>("[data-thread]").forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: path.closest("svg"),
                start: "top 92%",
                end: "bottom 40%",
                scrub: 1,
              },
            },
          );
        });
      });

      let disposed = false;
      document.fonts.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });

      return () => {
        disposed = true;
        media.revert();
      };
    },
    { scope },
  );

  const reservedPct = Math.min(
    96,
    Math.max(82, 100 - spotsLeft * 2),
  );

  const currentToast =
    activeToast !== null ? site.fomoToasts.items[activeToast] : null;

  const heroTestimonial = testimonials[0];
  const hasHeroVideo = availableVideos.includes(heroTestimonial.src);

  const handleHeroVideoActivate = () => {
    setHeroVideoPlaying(true);
    requestAnimationFrame(() => {
      const video = heroVideoRef.current;
      if (!video) return;
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  };

  return (
    <div ref={scope}>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      {/* 0. BARRA FOMO STICKY */}
      <aside
        ref={topbarRef}
        className="fomo-top-bar"
        aria-label="Aviso de oferta por tiempo limitado"
      >
        <div className="shell fomo-top-bar__inner">
          <span className="fomo-top-bar__badge">
            <Flame size={14} className="fomo-top-bar__flame" aria-hidden="true" />
            Oferta de hoy · +8 bonos gratis
          </span>
          <p className="fomo-top-bar__text">
            Inscripciones abiertas · Acceso de por vida y certificado
          </p>
          <div className="fomo-top-bar__meta">
            <span
              className="fomo-top-bar__timer"
              aria-label="Tiempo restante de la oferta"
            >
              <Timer size={14} aria-hidden="true" />
              Termina en{" "}
              <strong>
                {countdown.hours}:{countdown.minutes}:{countdown.seconds}
              </strong>
            </span>
            <span className="fomo-top-bar__spots">
              <span className="fomo-top-bar__dot" aria-hidden="true" />
              Solo {spotsLeft} cupos hoy
            </span>
            <a
              className="fomo-top-bar__link"
              href={upperCtaHref}
              {...upperCtaExternal}
            >
              Ver oferta
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>

      {/* 1. HERO + 4 PILARES DE CONFIANZA */}
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-top">
          <a
            href="#inicio"
            className="wordmark"
            aria-label="Punto & Encanto, inicio"
          >
            Punto <span className="wordmark__amp">&</span> Encanto
          </a>
          <div className="hero-top__right">
            <span className="hero-top__rating">
              <Star size={14} fill="currentColor" aria-hidden="true" />
              <strong>{site.ratingScore}</strong> · +{site.students} alumnas
            </span>
            <a href="#programa" className="hero-top__cta">
              Ver temario
            </a>
          </div>
        </div>

        <div className="hero-stack">
          <div className="hero-header">
            <div className="hero-badges">
              <span className="hero-pill">Taller 100% online</span>
              <span className="hero-pill">Acceso de por vida</span>
              <span className="hero-pill">Sin experiencia previa</span>
            </div>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-title__line">
                <span>Teje tus propios <em>amigurumis.</em></span>
              </span>
            </h1>
          </div>

          <div className="hero-stage">
            <div className="hero-side hero-side--left">
              <p className="hero-lead">
                El método paso a paso para pasar de los ovillos a piezas
                prolijas que puedas regalar, vender o disfrutar — incluso si
                nunca has tomado una aguja de crochet.
              </p>
              <ul className="hero-trust">
                <li>
                  <ShieldCheck size={16} strokeWidth={1.8} aria-hidden="true" />
                  Garantía {site.guaranteeDays} días sin riesgo
                </li>
                <li>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  Acceso inmediato 24/7 de por vida
                </li>
                <li>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  Certificado de finalización incluido
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="hero-video-card">
                <div className="hero-video-card__media">
                  {hasHeroVideo ? (
                    <video
                      ref={heroVideoRef}
                      src={heroTestimonial.src}
                      poster={heroTestimonial.poster}
                      autoPlay={!reducedMotion}
                      muted={!heroVideoPlaying}
                      loop={!heroVideoPlaying}
                      controls={heroVideoPlaying}
                      playsInline
                      preload="metadata"
                      aria-label={`Video testimonio de alumna: ${heroTestimonial.title}`}
                    />
                  ) : (
                    <Image
                      src={heroTestimonial.poster}
                      alt={heroTestimonial.alt}
                      fill
                      sizes="(max-width: 900px) 94vw, 56vw"
                      preload
                    />
                  )}

                  {!heroVideoPlaying && (
                    <>
                      <span className="hero-video-card__shade" aria-hidden="true" />
                      <span className="hero-video-card__badge">
                        Testimonio real · {heroTestimonial.title}
                      </span>
                      <button
                        type="button"
                        className="hero-video-card__play"
                        onClick={handleHeroVideoActivate}
                        aria-label="Reproducir testimonio con sonido"
                      >
                        <span className="hero-video-card__play-circle" aria-hidden="true">
                          <Play size={24} fill="currentColor" />
                        </span>
                        <span>
                          <strong>Activar sonido y ver testimonio</strong>
                          <small>{heroTestimonial.duration} · Empezó desde cero</small>
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="hero-side hero-side--right">
              <div className="hero-urgency">
                <span className="hero-urgency__dot" aria-hidden="true" />
                <span>
                  <strong>Inscríbete hoy:</strong> incluye los 8 bonos
                  exclusivos sin costo extra · Quedan{" "}
                  <strong>{spotsLeft} cupos</strong> disponibles.
                </span>
              </div>
              <div className="hero-actions">
                <a
                  className="button button--primary button--full"
                  href={upperCtaHref}
                  {...upperCtaExternal}
                >
                  {hasExplicitPrice
                    ? `Inscribirme por ${site.priceCurrent} ${site.currencyLabel}`
                    : "Sí, quiero asegurar mi cupo hoy"}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a className="button button--ghost button--full" href="#programa">
                  Ver el temario
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-pillars" aria-label="Pilares del taller">
          {heroPillars.map((pillar) => (
            <article
              key={pillar.title}
              className={`pillar${pillar.highlight ? " pillar--featured" : ""}`}
            >
              {pillar.badge && (
                <span className="pillar__badge">{pillar.badge}</span>
              )}
              <span className="pillar__icon">
                <Icon name={pillar.icon} size={20} />
              </span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <main id="contenido">
        {/* 2. PARA QUIÉN ES + QUÉ NO ES + CTA #1 + VIDEO TESTIMONIOS */}
        <section
          className="for-who"
          id="para-quien"
          aria-labelledby="for-who-title"
        >
          <div className="shell">
            <div className="for-who__top">
              <div className="for-who__list-box">
                <span className="eyebrow">¿Es para ti?</span>
                <h2 id="for-who-title">
                  Este taller está diseñado para ti si…
                </h2>
                <ul className="for-who__checks">
                  {forWho.map((item) => (
                    <li key={item}>
                      <span className="for-who__check-icon" aria-hidden="true">
                        <Check size={16} strokeWidth={2.4} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="for-who__side">
                <div className="not-for-who">
                  <span className="not-for-who__tag">Transparencia total</span>
                  <h3>Qué NO es este taller</h3>
                  <ul>
                    {notForWho.map((item) => (
                      <li key={item}>
                        <X size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mid-cta">
                  <div className="mid-cta__proof">
                    <span className="mid-cta__stars" aria-hidden="true">
                      <Star size={14} fill="currentColor" />
                      <Star size={14} fill="currentColor" />
                      <Star size={14} fill="currentColor" />
                      <Star size={14} fill="currentColor" />
                      <Star size={14} fill="currentColor" />
                    </span>
                    <span>
                      <strong>{site.ratingScore}</strong> · +{site.students}{" "}
                      alumnas inscritas
                    </span>
                  </div>
                  <p className="mid-cta__chips">
                    5 módulos · +12 diseños · 8 bonos gratis hoy
                  </p>
                  <a
                    className="button button--primary button--full"
                    href={upperCtaHref}
                    {...upperCtaExternal}
                  >
                    Quiero ver la oferta de hoy
                    <ArrowDown size={18} aria-hidden="true" />
                  </a>
                  <span className="mid-cta__micro">
                    Acceso inmediato · Garantía {site.guaranteeDays} días ·
                    Certificado incluido
                  </span>
                </div>
              </div>
            </div>

            {/* BLOQUE DESTACADO DE VIDEO TESTIMONIOS */}
            <div className="hook" id="testimonios" aria-labelledby="hook-title">
              <div className="hook__head">
                <div>
                  <span className="eyebrow">Ellas ya lo hicieron</span>
                  <h2 id="hook-title">
                    “¡Pensé que era <em>difícil!</em>”
                  </h2>
                  <p className="hook__sub">
                    En 2 semanas tejí mi primer diseño.
                  </p>
                </div>
                <p className="hook__text">
                  Mira cómo empezaron desde cero, con clases cortas y un método
                  que se puede repetir hasta que cada punto sale como quieres.
                  Toca cualquier video para escucharlo con sonido.
                </p>
              </div>

              <div className="hook__reels">
                {testimonials.map((testimonial, index) => {
                  const hasVideo = availableVideos.includes(testimonial.src);
                  return (
                    <button
                      key={testimonial.id}
                      className="reel"
                      onClick={() => setSelectedTestimonial(index)}
                      aria-label={`Abrir testimonio con sonido: ${testimonial.title}`}
                    >
                      {hasVideo ? (
                        <video
                          src={testimonial.src}
                          poster={testimonial.poster}
                          autoPlay={!reducedMotion}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src={testimonial.poster}
                          alt={testimonial.alt}
                          fill
                          sizes="(max-width: 700px) 92vw, 48vw"
                        />
                      )}
                      <span className="reel__shade" aria-hidden="true" />
                      <span className="reel__badge">Testimonio real</span>
                      <span className="reel__sound">
                        <VolumeX size={13} aria-hidden="true" />
                        Toca para escuchar
                      </span>
                      <span className="reel__meta">
                        <span>{testimonial.title}</span>
                        <span>{testimonial.duration}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. STACK DE VALOR: MOCKUP + 8 BONOS + BARRA RESUMEN (CTA #2) */}
        <section className="bonuses" id="bonos" aria-labelledby="bonuses-title">
          <div className="shell">
            <div className="section-head section-head--split">
              <div>
                <span className="eyebrow">Todo incluido hoy</span>
                <h2 id="bonuses-title">
                  El taller completo + 8 bonos sin costo extra.
                </h2>
              </div>
              <p>
                Materiales complementarios diseñados para que no te falte nada:
                desde acabados perfectos hasta costos, proveedores y una
                comunidad privada que te acompaña.
              </p>
            </div>

            <div className="bonuses__pack">
              <figure className="access__course">
                <div className="access__course-image">
                  <Image
                    src="/images/curso-crochet-paso-a-paso.webp"
                    alt="Mockup del curso Crochet Paso a Paso con guía de puntos, patrones descargables y proyectos terminados"
                    fill
                    sizes="(max-width: 900px) 90vw, 420px"
                  />
                </div>
              </figure>
              <div className="bonuses__pack-copy">
                <span className="bonus__badge bonus__badge--success">
                  INCLUIDO CON TU INSCRIPCIÓN
                </span>
                <h3>Tu kit digital completo de aprendizaje y emprendimiento</h3>
                <p>
                  Al inscribirte recibes acceso inmediato a los 5 módulos en
                  video, más de 12 diseños y técnicas explicadas paso a paso, y
                  los 8 bonos descargables listos para usar desde tu celular o
                  computador.
                </p>
                <ul className="check-list check-list--two">
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Videos HD repetibles 24/7
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Guías y patrones descargables
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Herramientas para vender tus piezas
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Comunidad VIP de soporte
                  </li>
                </ul>
              </div>
            </div>

            <div className="bonuses__grid">
              {bonuses.map((bonus, index) => (
                <article
                  className={`bonus${bonus.wide ? " bonus--wide" : ""}${
                    bonus.highlight ? " bonus--highlight" : ""
                  }`}
                  key={bonus.title}
                >
                  <div className="bonus__top">
                    <span className="bonus__number">
                      Bono #{index + 1}
                    </span>
                    <span
                      className={`bonus__badge${
                        bonus.highlight ? " bonus__badge--accent" : " bonus__badge--success"
                      }`}
                    >
                      {bonus.badge || "HOY GRATIS"}
                    </span>
                    <span className="bonus__icon">
                      <Icon name={bonus.icon} size={20} />
                    </span>
                  </div>
                  <h3>{bonus.title}</h3>
                  <p>{bonus.text}</p>
                  <div className="bonus__foot">
                    <span>Incluido con tu inscripción</span>
                    <strong>$0 HOY</strong>
                  </div>
                </article>
              ))}
            </div>

            <div className="bonuses__urgency">
              <p className="bonuses__note">
                <Flame size={18} aria-hidden="true" />
                <span>
                  Los <strong>8 bonos exclusivos</strong> se desbloquean gratis
                  solo al asegurar tu cupo hoy (termina en{" "}
                  <strong>
                    {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                  </strong>
                  ).
                </span>
              </p>
              <a
                className="button button--accent"
                href={upperCtaHref}
                {...upperCtaExternal}
              >
                Reclamar mi cupo + 8 bonos
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 4. MÉTODO EN 3 PASOS + COMPARATIVA */}
        <section className="method" id="metodo" aria-labelledby="method-title">
          <div className="shell">
            <div className="section-head">
              <span className="eyebrow">El método en 3 pasos</span>
              <h2 id="method-title">
                No necesitas más tutoriales.
                <br />
                Necesitas un camino claro.
              </h2>
              <p className="section-lead">
                Aprender saltando de video en video frustra. Por eso ordenamos
                el taller como una ruta progresiva que te lleva desde el primer
                punto hasta piezas listas para regalar o vender.
              </p>
            </div>

            <div className="method__steps">
              {methodSteps.map((step) => (
                <article className="step-card" key={step.step}>
                  <div className="step-card__head">
                    <span className="step-card__num">{step.step}</span>
                    <span className="step-card__icon">
                      <Icon name={step.icon} size={20} />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="step-card__result">
                    <Check size={15} aria-hidden="true" />
                    {step.result}
                  </span>
                </article>
              ))}
            </div>

            <div className="manifesto__compare">
              <article className="manifesto__compare-card">
                <span className="manifesto__compare-tag">Sin un método</span>
                <h3>Tutoriales sueltos</h3>
                <ul>
                  <li>
                    <span aria-hidden="true">–</span>
                    Saltas de video en video sin saber qué sigue.
                  </li>
                  <li>
                    <span aria-hidden="true">–</span>
                    Las piezas quedan desiguales y no sabes por qué.
                  </li>
                  <li>
                    <span aria-hidden="true">–</span>
                    Cuando aparece una duda, no tienes a quién preguntar.
                  </li>
                </ul>
              </article>
              <article className="manifesto__compare-card manifesto__compare-card--after">
                <span className="manifesto__compare-tag">
                  Con Punto & Encanto
                </span>
                <h3>Una ruta paso a paso</h3>
                <ul>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Avanzas en orden, desde los puntos base hasta tu pieza.
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Repites clases cortas hasta que cada punto sale prolijo.
                  </li>
                  <li>
                    <Check size={16} aria-hidden="true" />
                    Resuelves dudas en una comunidad privada que te acompaña.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 5. TRANSFORMACIÓN Y PROYECTOS */}
        <section
          className="transform"
          id="proyectos"
          aria-labelledby="transform-title"
        >
          <div className="shell">
            <div className="section-head section-head--split">
              <div>
                <span className="eyebrow">Lo que podrás crear</span>
                <h2 id="transform-title">
                  Imagina sostener tu primera pieza terminada.
                </h2>
              </div>
              <p>
                No solo copias un patrón: entiendes las bases para crear más de
                12 diseños distintos, personalizar colores y disfrutar cada
                puntada con orgullo.
              </p>
            </div>

            <div
              className="craft-strip"
              tabIndex={0}
              role="region"
              aria-label="Proyectos de referencia"
            >
              {craftPieces.map((piece, index) => (
                <figure
                  className={`craft-strip__item craft-strip__item--${index + 1}`}
                  key={piece.title}
                >
                  <div className="craft-strip__photo">
                    <Image
                      src={piece.image}
                      alt={piece.alt}
                      fill
                      sizes="(max-width: 700px) 72vw, 30vw"
                    />
                  </div>
                  <figcaption>
                    <strong>{piece.title}</strong>
                    <span>{piece.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="designs">
              <span className="eyebrow">Más de 12 diseños y técnicas</span>
              <ul>
                {designs.map((design) => (
                  <li key={design}>{design}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. PRUEBA SOCIAL: MÉTRICAS ANIMADAS + CHATS DE ALUMNAS */}
        <section
          className="social-proof"
          id="prueba-social"
          aria-labelledby="social-proof-title"
        >
          <div className="shell">
            <div className="hook__stats" aria-label="Cifras del taller">
              {stats.map((stat) => (
                <article className="hook__stat" key={stat.label}>
                  <AnimatedStat
                    value={stat.value}
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    reducedMotion={reducedMotion}
                  />
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>

            <div className="section-head social-proof__head">
              <span className="eyebrow">Opiniones verificadas</span>
              <h2 id="social-proof-title">
                Lo que cuentan quienes empezaron desde cero.
              </h2>
            </div>

            <div className="chat-grid">
              {writtenTestimonials.map((item) => (
                <article className="chat-card" key={item.name}>
                  <div className="chat-card__head">
                    <span className="chat-card__avatar" aria-hidden="true">
                      {item.initial}
                    </span>
                    <div>
                      <strong>{item.name}</strong>
                      <span className="chat-card__meta">
                        {item.city} · Alumna verificada
                      </span>
                    </div>
                    <span
                      className="chat-card__stars"
                      role="img"
                      aria-label="5 de 5 estrellas"
                    >
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="chat-card__bubble">“{item.quote}”</p>
                  <span className="chat-card__time">
                    {item.time}
                    <CheckCheck size={14} aria-hidden="true" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TEMARIO EN ACORDEÓN + EXPANDIR TODOS */}
        <section
          className="program shell"
          id="programa"
          aria-labelledby="program-title"
        >
          <div className="program__intro">
            <span className="eyebrow">Temario del taller</span>
            <h2 id="program-title">
              De tu primer punto a tu primera colección.
            </h2>
            <p>
              Un recorrido práctico de 5 módulos para aprender crochet desde los
              fundamentos y terminar creando amigurumis con acabados limpios.
            </p>
            <div className="program__badge">
              <span aria-hidden="true">0</span>
              <div>
                <strong>Sin experiencia previa</strong>
                <p>
                  Empiezas por los puntos base y avanzas a tu ritmo con clases
                  cortas y repetibles.
                </p>
              </div>
            </div>
          </div>

          <div className="program__body">
            <div className="program__toolbar">
              <span className="program__count">
                5 módulos · Acceso inmediato 24/7
              </span>
              <button
                type="button"
                className="program__toggle-all"
                onClick={toggleAllModules}
              >
                {allModulesOpen ? "Contraer todos" : "Expandir todos"}
              </button>
            </div>
            <div className="program__modules">
              {modules.map((module, index) => (
                <details
                  className="module"
                  key={module.title}
                  open={openModules.includes(index)}
                  onToggle={(event) =>
                    toggleModule(index, event.currentTarget.open)
                  }
                >
                  <summary>
                    <span className="module__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="module__title">{module.title}</span>
                    <Plus
                      className="module__plus"
                      size={20}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="module__content">
                    <p>{module.text}</p>
                    <ul>
                      {module.items.map((item) => (
                        <li key={item}>
                          <Check size={15} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. AUTORIDAD / HISTORIA + CERTIFICADO Y ACCESO */}
        <section
          className="authority"
          id="marca"
          aria-labelledby="brand-title"
        >
          <div className="shell brand-story">
            <div className="brand-story__visual">
              <div className="brand-story__photo">
                <Image
                  src="/images/brand-story-alumna-monstruo.webp"
                  alt="Alumna de Punto & Encanto con un amigurumi turquesa"
                  fill
                  sizes="(max-width: 900px) 90vw, 42vw"
                />
              </div>
              <AmbientVideo
                src={
                  availableVideos.includes("/videos/atelier-web.mp4")
                    ? "/videos/atelier-web.mp4"
                    : undefined
                }
                poster="/images/hero.webp"
                alt="Manos tejiendo a crochet sobre una mesa de trabajo"
                className="brand-story__video"
                sizes="(max-width: 700px) 34vw, 180px"
              />
              <span className="brand-story__sticker">
                Hecho a mano
                <small>explicado con calma</small>
              </span>
            </div>

            <div className="brand-story__copy">
              <span className="eyebrow">Quién está detrás</span>
              <h2 id="brand-title">
                Un hobby que se convirtió en un oficio.
              </h2>
              <p>
                Punto & Encanto nació tejiendo regalos para familiares y amigos.
                Lo que empezó como un pasatiempo se convirtió en una forma de
                crear ingresos y, después, en un taller para enseñar a otras
                mujeres a hacer lo mismo.
              </p>
              <p>
                Hoy acompañamos a más de {site.students} alumnas que aprenden a
                su ritmo, desde casa y con una comunidad que comparte avances,
                dudas y logros.
              </p>
              <ul className="check-list">
                <li>
                  <Check size={16} aria-hidden="true" />
                  Clases cortas, claras y repetibles
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  Acompañamiento real en Comunidad VIP
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  Enfoque práctico, creativo y comercial
                </li>
              </ul>
              <span className="brand-story__signature">
                Cada pieza cuenta una historia.
              </span>
            </div>
          </div>

          <div className="shell access-band" id="acceso">
            <div className="certificate">
              <div className="certificate__inner">
                <span className="certificate__brand">
                  Punto <span>&</span> Encanto
                </span>
                <span className="certificate__kicker">
                  Certificado de finalización
                </span>
                <h3>Taller de amigurumis</h3>
                <p>
                  Se otorga al completar el programa de formación en crochet y
                  creación de amigurumis.
                </p>
                <div className="certificate__seal" aria-hidden="true">
                  <span>P&E</span>
                  <Sparkles size={18} />
                </div>
                <span className="certificate__footer">
                  Emitido al completar el programa
                </span>
              </div>
            </div>

            <div className="access-band__copy">
              <span className="eyebrow">Acceso inmediato</span>
              <h3>Tu taller, cuando tú puedas.</h3>
              <div className="access-band__grid">
                {access.map((item) => (
                  <article className="access-item" key={item.title}>
                    <span className="access-item__icon">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. OFERTA (ÚNICO BLOQUE OSCURO PROTAGONISTA) */}
        <section
          className="enroll"
          id="inscripcion"
          aria-labelledby="enroll-title"
        >
          <span className="enroll__glow" aria-hidden="true" />
          <div className="shell enroll__wrap">
            <div className="enroll__head">
              <span className="eyebrow eyebrow--dark">Inscripción abierta</span>
              <h2 id="enroll-title">
                Asegura tu cupo hoy con los 8 bonos gratis.
              </h2>
              <p>
                Pago único, acceso inmediato de por vida y garantía total de{" "}
                {site.guaranteeDays} días para probar el taller sin riesgo.
              </p>
            </div>

            <div className="enroll__layout">
              {/* Columna lateral izquierda (prueba social) */}
              <aside
                className="enroll__side"
                aria-label="Reseñas de alumnas"
              >
                <div className="enroll__rating-box">
                  <div className="enroll__rating-stars" aria-hidden="true">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <strong>{site.ratingScore} calificación</strong>
                  <span>+{site.students} alumnas en el taller</span>
                </div>
                {writtenTestimonials.slice(0, 2).map((item) => (
                  <blockquote className="enroll__quote" key={item.name}>
                    <p>“{item.quote}”</p>
                    <footer>
                      <strong>{item.name}</strong> · {item.city}
                    </footer>
                  </blockquote>
                ))}
              </aside>

              {/* Tarjeta central protagonista de OFERTA */}
              <div className="enroll__panel">
                <div className="enroll__badges">
                  <span className="enroll__tag">
                    {hasDirectCheckout
                      ? "Pago seguro por Hotmart"
                      : "Inscripción asistida por WhatsApp"}
                  </span>
                  <span className="enroll__spots-badge">
                    <Flame size={13} aria-hidden="true" />
                    Solo {spotsLeft} cupos hoy
                  </span>
                </div>

                <h3 className="enroll__product-title">
                  Taller Online de Amigurumis
                </h3>
                <p className="enroll__product-sub">
                  5 módulos + 12 diseños + 8 bonos + Comunidad VIP + Certificado
                </p>

                <div className="enroll__price-box">
                  {hasExplicitPrice ? (
                    <>
                      {site.priceCompare && (
                        <span className="enroll__price-compare">
                          Antes {site.priceCompare} {site.currencyLabel}
                        </span>
                      )}
                      <p className="enroll__price">
                        {site.priceCurrent}{" "}
                        <small>{site.currencyLabel}</small>
                      </p>
                      <span className="enroll__price-meta">
                        Pago único · Acceso inmediato · De por vida
                      </span>
                    </>
                  ) : (
                    <>
                      <p className="enroll__price">
                        {hasDirectCheckout
                          ? "Precio especial hoy en tu moneda"
                          : "Precio promocional hoy por WhatsApp"}
                      </p>
                      <span className="enroll__price-meta">
                        {hasDirectCheckout
                          ? "El descuento y los 8 bonos gratis se aplican al abrir la página de pago."
                          : "Escríbenos para congelar el valor de hoy en tu moneda y activar tus 8 bonos gratis."}
                      </span>
                    </>
                  )}
                </div>

                <div
                  className="enroll__countdown"
                  aria-label="Cuenta regresiva para el cierre de los bonos gratuitos"
                >
                  <span className="enroll__countdown-label">
                    <Timer size={14} aria-hidden="true" />
                    Los 8 bonos gratis terminan en:
                  </span>
                  <div className="enroll__countdown-grid">
                    <div>
                      <strong>{countdown.hours}</strong>
                      <small>Horas</small>
                    </div>
                    <span aria-hidden="true">:</span>
                    <div>
                      <strong>{countdown.minutes}</strong>
                      <small>Min</small>
                    </div>
                    <span aria-hidden="true">:</span>
                    <div>
                      <strong>{countdown.seconds}</strong>
                      <small>Seg</small>
                    </div>
                  </div>
                </div>

                <div className="enroll__scarcity">
                  <div className="enroll__scarcity-head">
                    <span>Cupos de hoy con 8 bonos incluidos</span>
                    <strong>{reservedPct}% reservados</strong>
                  </div>
                  <div className="enroll__scarcity-bar" aria-hidden="true">
                    <span style={{ width: `${reservedPct}%` }} />
                  </div>
                </div>

                <ul className="enroll__checklist">
                  {offerChecklist.map((item) => (
                    <li key={item.label}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item.label}</span>
                      <em>{item.tag}</em>
                    </li>
                  ))}
                </ul>

                <a
                  className="button button--accent button--full enroll__cta"
                  href={checkoutHref}
                  {...externalLink}
                >
                  {hasExplicitPrice
                    ? `Sí, quiero inscribirme por ${site.priceCurrent} ${site.currencyLabel}`
                    : "Sí, quiero asegurar mi cupo ahora"}
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>

                <p className="enroll__small">
                  {hasDirectCheckout
                    ? `Acceso inmediato por correo · Garantía de ${site.guaranteeDays} días`
                    : `Atención inmediata por WhatsApp · Garantía de ${site.guaranteeDays} días`}
                </p>

                <div className="enroll__payments">
                  <Image
                    src="/images/tarjetas-credito-logos.png"
                    alt="Medios de pago aceptados: Visa, MasterCard, American Express y Diners Club"
                    width={280}
                    height={76}
                    className="enroll__payments-img"
                  />
                </div>

                <div className="enroll__security">
                  <Lock size={14} aria-hidden="true" />
                  <span>
                    Inscripción 100% segura · SSL · Sin cobros recurrentes
                  </span>
                </div>
              </div>

              {/* Columna lateral derecha (prueba social + soporte) */}
              <aside
                className="enroll__side"
                aria-label="Más reseñas y soporte"
              >
                {writtenTestimonials.slice(2, 4).map((item) => (
                  <blockquote className="enroll__quote" key={item.name}>
                    <p>“{item.quote}”</p>
                    <footer>
                      <strong>{item.name}</strong> · {item.city}
                    </footer>
                  </blockquote>
                ))}
                {whatsappHref && (
                  <div className="enroll__wa-box">
                    <MessageCircle size={20} aria-hidden="true" />
                    <div>
                      <strong>¿Tienes alguna duda?</strong>
                      <p>Te orientamos en minutos antes de inscribirte.</p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hablar por WhatsApp →
                      </a>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* 10. GARANTÍA 7 DÍAS */}
        <section className="guarantee" aria-labelledby="guarantee-title">
          <div className="shell guarantee__grid">
            <div className="guarantee__seal">
              <Image
                src="/images/garantia-7-dias-1-1-1.webp"
                alt="Sello de garantía de satisfacción de 7 días"
                width={180}
                height={180}
                className="guarantee__seal-img"
              />
            </div>
            <div className="guarantee__copy">
              <span className="eyebrow">Riesgo cero</span>
              <h2 id="guarantee-title">
                Pruébalo {site.guaranteeDays} días sin riesgo.
              </h2>
              <p>
                Entra al taller, mira las primeras clases, descarga las guías y
                conoce la comunidad con total tranquilidad. Queremos que te
                quedes solo si realmente te enamora la forma de aprender.
              </p>
              <p>
                Si dentro de los primeros {site.guaranteeDays} días consideras
                que no cumple o no supera tus expectativas, solicitas el
                reembolso en un clic o por mensaje y te devolvemos el 100% de tu
                dinero, sin preguntas incómodas.
              </p>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section
          className="faq shell"
          id="preguntas"
          aria-labelledby="faq-title"
        >
          <div className="faq__intro">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 id="faq-title">
              Todo lo que necesitas saber antes de entrar.
            </h2>
            <p>
              Si tu duda no está aquí, escríbenos por WhatsApp y te ayudamos a
              decidir sin compromiso.
            </p>
            {whatsappHref && (
              <a
                className="text-link"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablar por WhatsApp
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="faq__list">
            {faqs.map((faq) => (
              <details className="faq__item" key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 12. CIERRE EMOCIONAL + TARJETA WHATSAPP */}
        <section className="final" aria-labelledby="final-title">
          <Image
            src="/images/hero.webp"
            alt=""
            fill
            sizes="100vw"
            className="final__bg"
          />
          <span className="final__veil" aria-hidden="true" />
          <Thread className="final__thread" />
          <div className="shell final__content">
            <YarnMark />
            <span className="eyebrow eyebrow--dark">Tu próximo punto</span>
            <h2 id="final-title">
              Tu primer amigurumi empieza hoy.
            </h2>
            <p>
              Aprende a tu ritmo, con acompañamiento real y una comunidad que te
              empuja a terminar tu primera pieza con orgullo.
            </p>
            <span className="final__urgency">
              <Flame size={15} aria-hidden="true" />
              Solo {spotsLeft} cupos hoy · Cierra en {countdown.hours}:
              {countdown.minutes}:{countdown.seconds}
            </span>
            <a
              className="button button--accent"
              href={checkoutHref}
              {...externalLink}
            >
              {hasExplicitPrice
                ? `Sí, quiero inscribirme por ${site.priceCurrent} ${site.currencyLabel}`
                : "Sí, quiero asegurar mi cupo hoy"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <span className="final__small">
              Acceso inmediato de por vida · 8 bonos gratis hoy · Garantía de{" "}
              {site.guaranteeDays} días
            </span>

            {whatsappHref && (
              <div className="final__wa-card">
                <MessageCircle size={22} aria-hidden="true" />
                <div>
                  <strong>¿Prefieres que te ayudemos por WhatsApp?</strong>
                  <p>
                    Resolvemos tus dudas sobre medios de pago, moneda local y
                    acceso inmediato.
                  </p>
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="final__wa-btn"
                >
                  Escribir ahora
                </a>
              </div>
            )}

            <p className="final__signature">
              Con cariño, el equipo de Punto & Encanto.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer__top">
          <a
            href="#inicio"
            className="wordmark"
            aria-label="Punto & Encanto, inicio"
          >
            Punto <span className="wordmark__amp">&</span> Encanto
          </a>
          <p>
            Taller online de amigurumis.
            <br />
            Hecho a mano, explicado con calma.
          </p>
        </div>
        <div className="shell footer__legal">
          {hasDirectCheckout && (
            <p>
              Este producto se comercializa a través de Hotmart. Hotmart es la
              plataforma tecnológica y de pagos; no realiza un control editorial
              previo del producto ni evalúa directamente la experiencia o
              conocimientos técnicos de sus creadores.
            </p>
          )}
          <p>
            Esta página y el producto no forman parte del ecosistema de Meta ni
            de Meta Inc.
          </p>
          <p>
            El certificado es de finalización del taller y no constituye un
            título oficial.
          </p>
          <span>© 2026 Punto & Encanto</span>
        </div>
      </footer>

      <FloatingCta
        countdown={countdown}
        spotsLeft={spotsLeft}
        href={checkoutHref}
      />

      {/* TOAST DISCRETO DE PRUEBA SOCIAL */}
      {currentToast && (
        <div
          className="fomo-toast"
          role="status"
          aria-live="polite"
        >
          <span className="fomo-toast__dot" aria-hidden="true" />
          <div className="fomo-toast__body">
            <p>
              <strong>
                {currentToast.name} de {currentToast.city}
              </strong>{" "}
              {currentToast.action}
            </p>
            <span>{currentToast.time}</span>
          </div>
          <button
            type="button"
            className="fomo-toast__close"
            onClick={() => {
              setActiveToast(null);
              setToastDismissed(true);
            }}
            aria-label="Cerrar notificación"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* MODAL DE VIDEO TESTIMONIO CON SONIDO */}
      {selectedTestimonial !== null &&
        (() => {
          const testimonial = testimonials[selectedTestimonial];
          const hasVideo = availableVideos.includes(testimonial.src);
          return (
            <Modal
              title={`Testimonio: ${testimonial.title}`}
              onClose={() => setSelectedTestimonial(null)}
              className="video-modal"
            >
              <div className="video-modal__frame">
                {hasVideo ? (
                  <video
                    key={testimonial.src}
                    src={testimonial.src}
                    poster={testimonial.poster}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    aria-label={`Testimonio de una alumna: ${testimonial.title}`}
                  />
                ) : (
                  <Image
                    src={testimonial.poster}
                    alt={testimonial.alt}
                    fill
                    sizes="(max-width: 500px) 90vw, 420px"
                  />
                )}
              </div>
              <div className="video-modal__caption">
                <span className="eyebrow eyebrow--dark">
                  Testimonio de alumna
                </span>
                <p>{testimonial.title}</p>
                <span>Activa el sonido para escucharla.</span>
              </div>
            </Modal>
          );
        })()}
    </div>
  );
}
