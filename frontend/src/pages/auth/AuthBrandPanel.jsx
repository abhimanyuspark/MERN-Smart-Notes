import React from "react";

const AuthBrandPanel = () => {
  return (
    <div
      className="relative hidden md:flex flex-col justify-between p-10 text-white overflow-hidden"
      style={{
        background:
          "linear-gradient(150deg, #1b1768 0%, #2d25a8 52%, #4f46e5 100%)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-35 blur-3xl"
        style={{ background: "#818cf8" }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "#6366f1" }}
      />

      {/* Brand logo */}
      <div className="relative z-10 flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-xs border border-white/20 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
        </span>
        <span className="font-extrabold text-xl tracking-tight">
          Smart Notes AI
        </span>
      </div>

      {/* Headline */}
      <div className="relative z-10 my-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight">
          Turn your PDFs and photos into notes you can quiz
        </h2>
        <p className="mt-4 text-sm text-indigo-100/90 leading-relaxed">
          Upload a file, read the summary, ask questions, then test yourself.
        </p>
      </div>

      {/* Glowing Open Book & Floating File Cards Illustration */}
      <div className="relative z-10 flex items-end justify-center pt-2">
        <svg
          viewBox="0 0 320 185"
          className="w-full max-w-[300px] h-auto drop-shadow-2xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="bookGlow" cx="50%" cy="68%" r="48%">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pageLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eef2ff" />
              <stop offset="100%" stopColor="#c7d2fe" />
            </linearGradient>
            <linearGradient id="pageRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="pdfCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
            <linearGradient id="imgCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="docCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0e7ff" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
          </defs>

          {/* Soft glow beam rising from book */}
          <ellipse cx="160" cy="128" rx="125" ry="62" fill="url(#bookGlow)" />

          {/* Sparkles */}
          <circle cx="96" cy="36" r="3" fill="#e0e7ff" opacity="0.8" />
          <circle cx="228" cy="34" r="2.5" fill="#bae6fd" opacity="0.85" />
          <path
            d="M160 12l2.2 5.8L168 20l-5.8 2.2L160 28l-2.2-5.8L152 20l5.8-2.2L160 12z"
            fill="#e0f2fe"
            opacity="0.9"
          />

          {/* Floating PDF card */}
          <g transform="translate(68 62) rotate(-14)">
            <rect width="46" height="54" rx="10" fill="url(#pdfCard)" />
            <rect x="10" y="14" width="26" height="4" rx="2" fill="white" opacity="0.9" />
            <rect x="10" y="23" width="20" height="3.5" rx="1.75" fill="white" opacity="0.7" />
            <text
              x="23"
              y="43"
              textAnchor="middle"
              fill="white"
              fontSize="10"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              PDF
            </text>
          </g>

          {/* Floating Image card */}
          <g transform="translate(136 42)">
            <rect width="50" height="46" rx="10" fill="url(#imgCard)" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="16" cy="15" r="4" fill="#e0f2fe" />
            <path d="M8 36l11-12 8 8 6-6 9 10H8z" fill="#dbeafe" opacity="0.95" />
          </g>

          {/* Floating Note/Doc card */}
          <g transform="translate(208 60) rotate(13)">
            <rect width="46" height="54" rx="10" fill="url(#docCard)" />
            <rect x="10" y="15" width="26" height="4" rx="2" fill="#312e81" opacity="0.75" />
            <rect x="10" y="25" width="22" height="3.5" rx="1.75" fill="#4338ca" opacity="0.55" />
            <rect x="10" y="34" width="17" height="3.5" rx="1.75" fill="#4338ca" opacity="0.45" />
          </g>

          {/* Open Book cover shadow */}
          <path
            d="M42 152L160 174L278 152L268 144L160 162L52 144L42 152Z"
            fill="#1e1b4b"
            opacity="0.55"
          />

          {/* Left pages */}
          <path
            d="M52 136C84 128 124 134 160 156V166C124 146 84 140 50 148L52 136Z"
            fill="url(#pageLeft)"
          />
          <path
            d="M64 118C96 112 128 122 160 148V156C126 132 94 124 58 134L64 118Z"
            fill="#ffffff"
          />

          {/* Right pages */}
          <path
            d="M268 136C236 128 196 134 160 156V166C196 146 236 140 270 148L268 136Z"
            fill="url(#pageRight)"
          />
          <path
            d="M256 118C224 112 192 122 160 148V156C194 132 226 124 262 134L256 118Z"
            fill="#f8fafc"
          />

          {/* Subtle center spine */}
          <path d="M160 148V166" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export default AuthBrandPanel;
