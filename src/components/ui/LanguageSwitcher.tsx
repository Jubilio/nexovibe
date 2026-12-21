"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
export default function LanguageSwitcher() {
  const pathname = usePathname();
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    const sync = () => setSuffix(location.search + location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [pathname]);
  function refresh(event: React.MouseEvent<HTMLAnchorElement>) {
    const link = event.currentTarget;
    link.search = location.search;
    link.hash = location.hash;
  }
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const base = english ? pathname.slice(3) || "/" : pathname;
  return <nav className="language-switch" aria-label={english ? "Language" : "Idioma"}>
    <a onClick={refresh} href={base + suffix} lang="pt-MZ" hrefLang="pt-MZ" aria-current={!english ? "page" : undefined}>PT</a>
    <a onClick={refresh} href={(base === "/" ? "/en" : "/en" + base) + suffix} lang="en" hrefLang="en" aria-current={english ? "page" : undefined}>EN</a>
  </nav>;
}
