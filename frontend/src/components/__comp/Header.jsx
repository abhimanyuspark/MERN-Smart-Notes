import React from "react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router";
import { logout } from "../../redux/features/auth";

const Header = () => {
  const { auth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onLogout = async () => {
    await toast.promise(dispatch(logout()).unwrap(), {
      loading: "Logging out...",
      success: () => {
        navigate("/login");
        return "Logged out successfully";
      },
      error: (err) => err,
    });
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 ${
      isActive
        ? "bg-primary/12 text-primary"
        : "text-base-content/70 hover:text-base-content hover:bg-base-200"
    }`;

  const userInitial = auth?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <nav className="h-16 w-full bg-base-100/95 backdrop-blur-md border-b border-base-300 px-4 sm:px-6 flex items-center justify-between gap-3">
      {/* Brand */}
      <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
        <span className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center shadow-sm shadow-primary/25 group-hover:scale-105 transition-transform">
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
        <span className="font-extrabold text-base sm:text-lg tracking-tight text-base-content">
          Smart Notes AI
        </span>
      </Link>

      {/* Center navigation links */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        {auth ? (
          <>
            <NavLink to="/" end className={navLinkClass}>
              My Notes
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              Profile
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              Settings
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login" className={navLinkClass}>
              Log in
            </NavLink>
            <NavLink to="/register" className={navLinkClass}>
              Register
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              Settings
            </NavLink>
          </>
        )}
      </div>

      {/* Right user avatar menu */}
      <div className="flex items-center justify-end shrink-0 min-w-9">
        {auth && (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              aria-label="Account menu"
              className="w-9 h-9 rounded-full bg-neutral text-neutral-content font-bold text-sm flex items-center justify-center cursor-pointer ring-2 ring-transparent hover:ring-primary/30 transition-all shadow-xs"
            >
              {userInitial}
            </div>

            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-2xl border border-base-300 z-50 mt-3 w-56 p-2 shadow-lg"
            >
              <li className="px-3 py-2 pointer-events-none border-b border-base-200 mb-1">
                <span className="font-bold text-sm text-base-content truncate p-0">
                  {auth?.name}
                </span>
                <span className="text-xs text-base-content/55 truncate p-0">
                  {auth?.email}
                </span>
              </li>
              <li>
                <Link to="/profile" className="rounded-lg py-2 font-medium">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/settings" className="rounded-lg py-2 font-medium">
                  Settings
                </Link>
              </li>
              <li className="mt-1 pt-1 border-t border-base-200">
                <button
                  onClick={onLogout}
                  className="rounded-lg py-2 font-medium text-error hover:bg-error/10"
                >
                  Log out
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;
