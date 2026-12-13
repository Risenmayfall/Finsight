import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

const systemTheme = () =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

export function useTheme() {
  // Daha önce seçim yapılmadıysa işletim sisteminin temasıyla başla
  const [theme, setTheme] = useLocalStorage("finsight-theme", systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return [theme, toggle];
}