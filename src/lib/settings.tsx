import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
type FontScale = "normal" | "large" | "xlarge";

interface SettingsState {
  theme: Theme;
  fontScale: FontScale;
  setTheme: (t: Theme) => void;
  setFontScale: (f: FontScale) => void;
}

const SettingsContext = createContext<SettingsState | null>(null);

const THEME_KEY = "dpk:theme";
const FONT_KEY = "dpk:fontScale";

const fontScaleValue: Record<FontScale, string> = {
  normal: "16px",
  large: "18px",
  xlarge: "20px",
};

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [fontScale, setFontScaleState] = useState<FontScale>("normal");

  useEffect(() => {
    const t = (localStorage.getItem(THEME_KEY) as Theme) || "light";
    const f = (localStorage.getItem(FONT_KEY) as FontScale) || "normal";
    setThemeState(t);
    setFontScaleState(f);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.fontSize = fontScaleValue[fontScale];
  }, [theme, fontScale]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem(THEME_KEY, t);
  };
  const setFontScale = (f: FontScale) => {
    setFontScaleState(f);
    localStorage.setItem(FONT_KEY, f);
  };

  return (
    <SettingsContext.Provider value={{ theme, fontScale, setTheme, setFontScale }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
