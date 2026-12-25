import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../../redux/features/theme";

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    iconColor: "text-amber-500",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
      >
        <circle cx="12" cy="12" r="4.5" />
        <path
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
        />
      </svg>
    ),
  },
  {
    id: "dark",
    label: "Dark",
    iconColor: "text-slate-700 dark:text-slate-300",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
      </svg>
    ),
  },
  {
    id: "dracula",
    label: "Dracula",
    iconColor: "text-violet-600",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
      >
        <path d="M12 2C7.58 2 4 5.58 4 10c0 2.74 1.38 5.16 3.48 6.6L8 21l4-2 4 2 .52-4.4C18.62 15.16 20 12.74 20 10c0-4.42-3.58-8-8-8Zm-2.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
      </svg>
    ),
  },
  {
    id: "cyberpunk",
    label: "Cyberpunk",
    iconColor: "text-fuchsia-500",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: "forest",
    label: "Forest",
    iconColor: "text-emerald-600",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-7 h-7"
      >
        <path d="M12 2 5 11h3.5L4 18h6.5v4h3v-4H20l-4.5-7H19L12 2Z" />
      </svg>
    ),
  },
];

const ThemeToggle = () => {
  const activeTheme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  return (
    <ul className="grid gap-4 grid-cols-2 sm:grid-cols-3">
      {THEME_OPTIONS.map((t) => {
        const isSelected = activeTheme === t.id;
        return (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => dispatch(setTheme(t.id))}
              className={`relative w-full h-32 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-150 cursor-pointer bg-base-100 ${
                isSelected
                  ? "border-primary shadow-md shadow-primary/15 ring-2 ring-primary/15"
                  : "border-base-300 hover:border-primary/40 hover:shadow-sm"
              }`}
            >
              {isSelected && (
                <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-xs">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-3.5 h-3.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              )}

              <span className={t.iconColor}>{t.icon}</span>
              <span className="text-sm font-bold text-base-content">
                {t.label}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default ThemeToggle;
