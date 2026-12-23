"use client";
import { useEffect, useState } from "react";

const key = "nexovibe-theme";
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  function apply(value: boolean) {
    document.documentElement.dataset.theme = value ? "light" : "dark";
    setLight(value);
  }
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => {
      let preference = null;
      try { preference = localStorage.getItem(key); } catch { /* use system preference */ }
      apply(preference === "light" || (preference !== "dark" && media.matches));
    };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const label = light ? "Activar modo escuro" : "Activar modo claro";
  return (
    <button type="button" className="theme-toggle" aria-label={label} title={label}
      onClick={() => {
        apply(!light);
        try { localStorage.setItem(key, light ? "dark" : "light"); } catch { /* page only */ }
      }}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        {light ? <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/> :
          <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}
      </svg>
    </button>
  );
}
