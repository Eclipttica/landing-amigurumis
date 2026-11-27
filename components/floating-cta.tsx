"use client";

import { ArrowUpRight, Flame, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import {
  hasExplicitPrice,
  isExternalEnroll,
  site,
} from "@/lib/site";
import type { CountdownParts } from "@/lib/use-conversion";

export function FloatingCta({
  countdown,
  spotsLeft,
  href,
}: {
  countdown: CountdownParts;
  spotsLeft: number;
  href: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const offer = document.querySelector<HTMLElement>("#inscripcion");
    const footer = document.querySelector<HTMLElement>(".footer");

    let heroVisible = true;
    let offerVisible = false;
    let footerVisible = false;

    const update = () => {
      const pastHero = hero ? !heroVisible : window.scrollY > 560;
      setVisible(pastHero && !offerVisible && !footerVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) heroVisible = entry.isIntersecting;
          if (entry.target === offer) offerVisible = entry.isIntersecting;
          if (entry.target === footer) footerVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0.08 },
    );

    if (hero) observer.observe(hero);
    if (offer) observer.observe(offer);
    if (footer) observer.observe(footer);
    update();

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`sticky-cta${visible ? " is-visible" : ""}`}
      role="region"
      aria-label="Barra rápida de inscripción"
    >
      <div className="shell sticky-cta__inner">
        <div className="sticky-cta__info">
          <strong className="sticky-cta__title">
            {site.name} · +8 bonos gratis hoy
          </strong>
          <div className="sticky-cta__meta">
            <span className="sticky-cta__timer">
              <Timer size={13} aria-hidden="true" />
              {countdown.hours}:{countdown.minutes}:{countdown.seconds}
            </span>
            <span className="sticky-cta__spots">
              <Flame size={13} aria-hidden="true" />
              Solo {spotsLeft} cupos
            </span>
          </div>
        </div>
        <a
          href={href}
          target={isExternalEnroll ? "_blank" : undefined}
          rel={isExternalEnroll ? "noopener noreferrer" : undefined}
          className="floating-cta sticky-cta__btn"
          aria-label="Quiero mi cupo ahora"
        >
          <span>
            {hasExplicitPrice
              ? `Inscribirme por ${site.priceCurrent} ${site.currencyLabel}`
              : "Quiero mi cupo ahora"}
          </span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
