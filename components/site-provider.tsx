"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CityName } from "@/lib/site-data";

type ThemeMode = "light" | "dark";

type SiteSettingsValue = {
  theme: ThemeMode;
  city: CityName;
  setCity: (city: CityName) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

const SiteSettingsContext = createContext<SiteSettingsValue | null>(null);

const THEME_KEY = "forgepc-theme";
const CITY_KEY = "forgepc-city";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  return savedTheme === "dark" ? "dark" : "light";
}

function getInitialCity(): CityName {
  if (typeof window === "undefined") {
    return "Москва";
  }

  const savedCity = localStorage.getItem(CITY_KEY);
  return savedCity === "Санкт-Петербург" ? "Санкт-Петербург" : "Москва";
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [city, setCity] = useState<CityName>(getInitialCity);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(CITY_KEY, city);
  }, [city]);

  const value = useMemo<SiteSettingsValue>(
    () => ({
      theme,
      city,
      setCity,
      setTheme,
      toggleTheme: () =>
        setTheme((current) => (current === "light" ? "dark" : "light")),
    }),
    [theme, city],
  );

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error("useSiteSettings должен использоваться внутри SiteProvider.");
  }
  return context;
}
