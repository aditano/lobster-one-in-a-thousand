import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeKind = "light" | "dark";

export type Theme = {
  kind: ThemeKind;
  bg: {
    base: string;
    subtle: string;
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

const lightTheme: Theme = {
  kind: "light",
  bg: {
    base: "#FFFFFF",
    subtle: "#F4F6F8",
  },
  text: {
    primary: "#111827",
    secondary: "#6B7280",
    onPrimary: "#FFFFFF",
    warning: "#B45309",
  },
  border: {
    default: "#E5E7EB",
    strong: "#D1D5DB",
  },
  fill: {
    primary: "#0B5FFF",
    secondary: "#EEF2F7",
  },
  dataviz: {
    other: "#8A8F98",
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

const darkTheme: Theme = {
  kind: "dark",
  bg: {
    base: "#0B1220",
    subtle: "#141C2B",
  },
  text: {
    primary: "#F3F4F6",
    secondary: "#9CA3AF",
    onPrimary: "#FFFFFF",
    warning: "#FBBF24",
  },
  border: {
    default: "#243044",
    strong: "#334155",
  },
  fill: {
    primary: "#3B82F6",
    secondary: "#1A2436",
  },
  dataviz: {
    other: "#8A8F98",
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

type ThemePreference = "system" | "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  preference: ThemePreference;
  setPreference: (pref: ThemePreference) => void;
  toggleKind: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function systemKind(): ThemeKind {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>("system");
  const [system, setSystem] = useState<ThemeKind>(systemKind);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSystem(mq.matches ? "dark" : "light");
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const kind: ThemeKind =
    preference === "system" ? system : preference === "dark" ? "dark" : "light";

  const theme = useMemo(() => (kind === "dark" ? darkTheme : lightTheme), [kind]);

  useEffect(() => {
    document.documentElement.dataset.theme = kind;
    document.documentElement.style.colorScheme = kind;
    document.body.style.background = theme.bg.base;
    document.body.style.color = theme.text.primary;
  }, [kind, theme]);

  const toggleKind = useCallback(() => {
    setPreference((prev) => {
      const current = prev === "system" ? system : prev;
      return current === "dark" ? "light" : "dark";
    });
  }, [system]);

  const value = useMemo(
    () => ({ theme, preference, setPreference, toggleKind }),
    [theme, preference, toggleKind],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
