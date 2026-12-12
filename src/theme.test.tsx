import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "./App";
import { ThemeProvider, useTheme, type Theme } from "./theme";

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.style.colorScheme = "";
  document.body.style.background = "";
  document.body.style.color = "";
});

function ThemeProbe({ onTheme }: { onTheme: (theme: Theme) => void }) {
  const { theme } = useTheme();
  onTheme(theme);
  return null;
}

describe("dark-mode-only theme", () => {
  it("defaults to dark styling with no light/dark toggle in the DOM", () => {
    let captured: Theme | null = null;

    render(
      <ThemeProvider>
        <ThemeProbe onTheme={(theme) => {
          captured = theme;
        }} />
        <App />
      </ThemeProvider>,
    );

    expect(captured).not.toBeNull();
    expect(captured!.kind).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");

    expect(
      screen.queryByRole("button", { name: /toggle light and dark mode/i }),
    ).toBeNull();
    expect(screen.queryByRole("button", { name: /light mode/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /dark mode/i })).toBeNull();
  });

  it("does not expose light-mode theme switching", () => {
    const bag: { ctx: ReturnType<typeof useTheme> | null } = { ctx: null };

    function Capture() {
      bag.ctx = useTheme();
      return null;
    }

    render(
      <ThemeProvider>
        <Capture />
      </ThemeProvider>,
    );

    expect(bag.ctx).not.toBeNull();
    expect(bag.ctx!).not.toHaveProperty("toggleKind");
    expect(bag.ctx!).not.toHaveProperty("preference");
    expect(bag.ctx!).not.toHaveProperty("setPreference");
    expect(bag.ctx!.theme.kind).toBe("dark");
  });

  it("renders the deep-sea atmosphere behind the start screen", () => {
    const { container } = render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    const sea = container.querySelector(".deep-sea-bg");
    expect(sea).not.toBeNull();
    expect(sea?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector(".deep-sea-bg__gradient")).not.toBeNull();
    expect(container.querySelector(".deep-sea-bg__rays")).not.toBeNull();
    expect(container.querySelector(".deep-sea-bg__grid")).not.toBeNull();
  });
});

