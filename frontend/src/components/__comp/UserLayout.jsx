import React from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import { useSelector } from "react-redux";

const UserLayout = () => {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div
      className="min-h-dvh w-full bg-base-200 text-base-content flex flex-col"
      data-theme={theme}
    >
      <header className="w-full h-16 fixed top-0 left-0 z-50">
        <Header />
      </header>

      <main className="flex-1 w-full pt-16 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;
