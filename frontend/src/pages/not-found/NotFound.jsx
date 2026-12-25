import React from "react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import Header from "../../components/__comp/Header";

const NotFound = () => {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div
      className="min-h-dvh w-full bg-base-200 text-base-content flex flex-col"
      data-theme={theme}
    >
      <header className="w-full h-16 fixed top-0 left-0 z-50">
        <Header />
      </header>

      <main className="flex-1 pt-16 flex flex-col items-center justify-center px-6 py-12 text-center animate-fade-in">
        {/* Open book + magnifying glass illustration */}
        <svg
          viewBox="0 0 280 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-64 sm:w-72 h-auto mb-6"
        >
          {/* Soft cloud backdrop */}
          <ellipse cx="140" cy="108" rx="98" ry="44" fill="#e0e7ff" opacity="0.65" />
          <circle cx="96" cy="84" r="32" fill="#e0e7ff" opacity="0.55" />
          <circle cx="178" cy="80" r="28" fill="#dbeafe" opacity="0.55" />

          {/* Sparkles */}
          <path
            d="M214 38l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7z"
            fill="#fbbf24"
          />
          <circle cx="62" cy="58" r="4" fill="#c7d2fe" />
          <circle cx="72" cy="136" r="3" fill="#a5b4fc" />

          {/* Open book */}
          <path
            d="M52 134l82 14 82-14V74l-82 14-82-14v60Z"
            fill="#818cf8"
          />
          <path
            d="M58 66c26-6 54 0 76 16v58c-22-14-50-20-76-14V66Z"
            fill="#ffffff"
            stroke="#c7d2fe"
            strokeWidth="2"
          />
          <path
            d="M210 66c-26-6-54 0-76 16v58c22-14 50-20 76-14V66Z"
            fill="#f5f6ff"
            stroke="#c7d2fe"
            strokeWidth="2"
          />

          {/* Book lines */}
          <line x1="74" y1="84" x2="114" y2="90" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="74" y1="98" x2="118" y2="104" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="74" y1="112" x2="108" y2="117" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />

          <line x1="154" y1="90" x2="194" y2="84" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="150" y1="104" x2="194" y2="98" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />

          {/* Magnifying glass */}
          <circle
            cx="176"
            cy="92"
            r="28"
            fill="#e0e7ff"
            fillOpacity="0.6"
            stroke="#4f46e5"
            strokeWidth="7"
          />
          <path
            d="M196 113l22 22"
            stroke="#4f46e5"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M163 80a16 16 0 0 1 16-4"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content">
          Page not found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-base-content/60 max-w-md leading-relaxed">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        <Link
          to="/"
          className="btn btn-primary h-11 px-6 rounded-xl font-semibold border-0 shadow-md shadow-primary/25 mt-7 gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
          </svg>
          Back to My Notes
        </Link>
      </main>
    </div>
  );
};

export default NotFound;
