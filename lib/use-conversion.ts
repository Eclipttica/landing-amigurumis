"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { enrollHref, isExternalEnroll, site } from "@/lib/site";

const DEADLINE_KEY = "pe_offer_deadline_v1";
const SPOTS_KEY = "pe_offer_spots_v1";
const FALLBACK_SECONDS = 2 * 3600 + 47 * 60 + 19;
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export interface CountdownParts {
  hours: string;
  minutes: string;
  seconds: string;
}

export function formatCountdown(totalSeconds: number): CountdownParts {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = String(Math.floor(safe / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const seconds = String(safe % 60).padStart(2, "0");
  return { hours, minutes, seconds };
}

function getOrCreateDeadline(): number {
  const durationMs = site.countdown.evergreenHours * 3600 * 1000;
  try {
    const stored = window.localStorage.getItem(DEADLINE_KEY);
    const parsed = stored ? Number(stored) : NaN;
    if (Number.isFinite(parsed) && parsed > Date.now() + 60_000) {
      return parsed;
    }
    const next = Date.now() + durationMs;
    window.localStorage.setItem(DEADLINE_KEY, String(next));
    return next;
  } catch {
    return Date.now() + FALLBACK_SECONDS * 1000;
  }
}

export function appendUtmsToHref(baseHref: string): string {
  if (
    !site.passUtmsToCheckout ||
    !isExternalEnroll ||
    typeof window === "undefined"
  ) {
    return baseHref;
  }
  const params = new URLSearchParams(window.location.search);
  const utmEntries: [string, string][] = [];
  params.forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_") && value) {
      utmEntries.push([key, value]);
    }
  });
  if (utmEntries.length === 0) return baseHref;

  try {
    const url = new URL(baseHref);
    if (url.hostname.includes("hotmart")) {
      const source = params.get("utm_source");
      const campaign =
        params.get("utm_campaign") || params.get("utm_content") || "";
      if (source && !url.searchParams.has("src")) {
        url.searchParams.set("src", source);
      }
      if (campaign && !url.searchParams.has("sck")) {
        url.searchParams.set("sck", campaign);
      }
    }
    for (const [key, value] of utmEntries) {
      if (!url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  } catch {
    return baseHref;
  }
}

const subscribeNoop = () => () => {};
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getMotionSnapshot = () => window.matchMedia(MOTION_QUERY).matches;
const getMotionServer = () => false;

const getCheckoutSnapshot = () => appendUtmsToHref(enrollHref);
const getCheckoutServer = () => enrollHref;

function readStoredSpots(): number {
  try {
    const stored = window.sessionStorage.getItem(SPOTS_KEY);
    const parsed = stored ? Number(stored) : NaN;
    if (
      Number.isFinite(parsed) &&
      parsed >= site.fomoSpots.minSpots &&
      parsed <= site.fomoSpots.initialSpots
    ) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return site.fomoSpots.initialSpots;
}

export function useConversionState() {
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServer,
  );
  const checkoutHref = useSyncExternalStore(
    subscribeNoop,
    getCheckoutSnapshot,
    getCheckoutServer,
  );
  const [secondsLeft, setSecondsLeft] = useState(FALLBACK_SECONDS);
  const [spotsLeft, setSpotsLeft] = useState(site.fomoSpots.initialSpots);

  useEffect(() => {
    const deadline = getOrCreateDeadline();
    const sync = () => {
      const remaining = Math.floor((deadline - Date.now()) / 1000);
      if (remaining <= 60) {
        try {
          window.localStorage.removeItem(DEADLINE_KEY);
        } catch {
          // ignore storage errors
        }
        setSecondsLeft(site.countdown.evergreenHours * 3600);
      } else {
        setSecondsLeft(remaining);
      }
    };
    const initial = window.setTimeout(sync, 0);
    if (reducedMotion) return () => window.clearTimeout(initial);
    const interval = window.setInterval(sync, 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!site.fomoSpots.enabled) return;
    const syncStored = window.setTimeout(() => {
      const stored = readStoredSpots();
      setSpotsLeft(stored);
      try {
        window.sessionStorage.setItem(SPOTS_KEY, String(stored));
      } catch {
        // ignore storage errors
      }
    }, 0);

    if (reducedMotion) return () => window.clearTimeout(syncStored);

    const dropTimer = window.setTimeout(() => {
      setSpotsLeft((prev) => {
        const next = Math.max(site.fomoSpots.minSpots, prev - 1);
        try {
          window.sessionStorage.setItem(SPOTS_KEY, String(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    }, site.fomoSpots.dropAfterMs);

    return () => {
      window.clearTimeout(syncStored);
      window.clearTimeout(dropTimer);
    };
  }, [reducedMotion]);

  return {
    reducedMotion,
    countdown: formatCountdown(secondsLeft),
    spotsLeft,
    checkoutHref,
  };
}
