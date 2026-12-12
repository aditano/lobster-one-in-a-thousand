import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";

export type ThemeKind = "dark";

export type Theme = {
  kind: ThemeKind;
  bg: {
    base: string;
    subtle: string;
    panel: string;
  };
  text: {
    primary: string;
    secondary: string;
    onPrimary: string;
    warning: string;
  };
  border: {
    default: string;
    strong: string;
  };
  fill: {
    primary: string;
    secondary: string;
    accent: string;
  };
  dataviz: {
    other: string;
  };
  font: {
    family: string;
  };
  weight: {
    regular: number;
    medium: number;
    semibold: number;
  };
};

/** Krillion-inspired abyssal dark theme — the sole theme of the app. */
export const darkTheme: Theme = {
  kind: "dark",
  bg: {
    base: "#050a14",
    subtle: "#0d1830",
    panel: "rgba(8, 24, 46, 0.92)",
  },
  text: {
    primary: "#e8f1ff",
    secondary: "#7d93b8",
    onPrimary: "#050a14",
    warning: "#ffd166",
  },
  border: {
    default: "rgba(125, 147, 184, 0.28)",
    strong: "rgba(77, 227, 255, 0.35)",
  },
  fill: {
    primary: "#4de3ff",
    secondary: "rgba(13, 24, 48, 0.95)",
    accent: "#D7402B",
  },
  dataviz: {
    other: "#8fa3c4",
  },
  font: {
    family:
      '"IBM Plex Sans", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
  },
};

type ThemeContextValue = {
  theme: Theme;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useMemo(() => darkTheme, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
    document.body.style.background = theme.bg.base;
    document.body.style.color = theme.text.primary;
  }, [theme]);

  const value = useMemo(() => ({ theme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
