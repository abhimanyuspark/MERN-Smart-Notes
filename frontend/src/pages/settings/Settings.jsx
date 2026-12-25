import React from "react";
import ThemeToggle from "../../components/__comp/ThemeToggle";

const Settings = () => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-content">
          Settings
        </h1>
        <p className="text-sm text-base-content/60 mt-1">
          Choose a theme. It applies to every page.
        </p>
      </div>

      <ThemeToggle />
    </div>
  );
};

export default Settings;
