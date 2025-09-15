import { useDarkMode } from "../../../utils/context/DarkModeContext";

const ThemeToggle = () => {
  const { isDark, toggleDarkMode } = useDarkMode();

  if (isDark === null) return null;

  return (
    <button
      onClick={toggleDarkMode}
      className="px-4 py-2 rounded bg-transparent md:bg-zinc-900 md:dark:bg-white text-white md:text-white md:dark:text-black"

    >   
    <span className="block md:hidden">
      {isDark ? "☀️" : "🌙"}
    </span>

    <span className="hidden md:inline">
      {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </span>
    </button>
  );
};

export default ThemeToggle;
