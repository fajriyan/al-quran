import { useCallback, useContext, useEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const THEME_KEYS = { dark: "201273891793871263120", light: "231273891793871263123" };

const readStoredTheme = () => {
   try {
      return JSON.parse(localStorage.getItem("theme"))?.theme === "dark" ? "dark" : "light";
   } catch {
      return "light";
   }
};

/** State + persistence tema untuk provider di App. */
export function useThemeState() {
   const [theme, setTheme] = useState(readStoredTheme);

   useEffect(() => {
      const root = document.documentElement;
      root.classList.toggle("dark", theme === "dark");
      root.classList.toggle("light", theme !== "dark");
      localStorage.setItem("theme", JSON.stringify({ theme, key: THEME_KEYS[theme] }));
   }, [theme]);

   return [theme, setTheme];
}

/** Baca tema + toggle dari ThemeContext. */
export function useTheme() {
   const [theme, setTheme] = useContext(ThemeContext);
   const toggleTheme = useCallback(() => setTheme((prev) => (prev === "dark" ? "light" : "dark")), [setTheme]);
   return [theme, toggleTheme];
}
