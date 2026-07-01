import React, {
  useEffect,
  useState,
} from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add(
        "bg-dark",
        "text-white"
      );
    } else {
      document.body.classList.remove(
        "bg-dark",
        "text-white"
      );
    }
  }, [darkMode]);

  return (
    <button
      className="btn btn-outline-secondary"
      onClick={() =>
        setDarkMode(!darkMode)
      }
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>
  );
};

export default ThemeToggle;