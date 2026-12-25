import React, { useState } from "react";

const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  error,
  placeholder,
  icon,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={name}
          className="text-xs font-semibold text-base-content/75 ml-0.5"
        >
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2.5 px-3.5 h-11 rounded-xl bg-base-100 border transition-all duration-150 ${
          error
            ? "border-error focus-within:ring-2 focus-within:ring-error/20"
            : "border-base-300 hover:border-primary/40 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15"
        }`}
      >
        {icon && (
          <span className="text-base-content/45 shrink-0 flex items-center">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={resolvedType}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className="flex-1 min-w-0 bg-transparent outline-none text-sm text-base-content placeholder:text-base-content/40"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="text-base-content/45 hover:text-base-content/80 transition-colors cursor-pointer shrink-0"
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-error font-medium text-xs ml-0.5">{error}</p>
      )}
    </div>
  );
};

export default Input;
