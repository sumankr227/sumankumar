"use client";

import { useCallback, useEffect, useState } from "react";

export type ThemePref = "light" | "dark" | "system";
import { THEME_KEY as KEY } from "./theme-script";

function apply(pref: ThemePref) {
  const dark = pref === "dark" || (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme-pref", pref);
  window.dispatchEvent(new CustomEvent("themechange"));
}

/** Shared theme state for the header toggle and the footer switch. */
export function useTheme() {
  const [pref, setPref] = useState<ThemePref>("system");
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sync = () => {
      const p = (document.documentElement.getAttribute("data-theme-pref") as ThemePref) || "system";
      setPref(p);
      setResolved(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    };
    sync();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => {
      if ((document.documentElement.getAttribute("data-theme-pref") || "system") === "system") apply("system");
    };
    mq.addEventListener("change", onSystem);
    window.addEventListener("themechange", sync);
    return () => {
      mq.removeEventListener("change", onSystem);
      window.removeEventListener("themechange", sync);
    };
  }, []);

  const choose = useCallback((p: ThemePref) => {
    try {
      localStorage.setItem(KEY, p);
    } catch {
      /* storage unavailable — still apply for this page view */
    }
    apply(p);
  }, []);

  return { pref, resolved, choose };
}
