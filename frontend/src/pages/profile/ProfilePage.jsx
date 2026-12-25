import React from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../../redux/features/auth";

const ProfilePage = () => {
  const { auth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userInitial = auth?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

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

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-content">
          Profile
        </h1>
        <p className="text-sm text-base-content/60 mt-1">
          View your account details and status.
        </p>
      </div>

      {/* Layout matching mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Account card */}
        <div className="lg:col-span-7 bg-base-100 rounded-3xl border border-base-300 shadow-xs p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-neutral text-neutral-content text-3xl font-extrabold flex items-center justify-center shrink-0 shadow-md">
              {userInitial}
            </div>
            <div className="min-w-0">
              <h2 className="text-xl font-extrabold text-base-content truncate">
                {auth?.name || "User"}
              </h2>
              <p className="text-sm text-base-content/60 truncate mt-0.5">
                {auth?.email || ""}
              </p>
            </div>
          </div>

          <div className="h-px bg-base-200" />

          <div className="flex flex-col gap-4">
            <Field label="Name" value={auth?.name} />
            <Field label="Email" value={auth?.email} />
          </div>
        </div>

        {/* Status & actions */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-base-100 rounded-3xl border border-base-300 shadow-xs p-6 flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/12 text-emerald-500 flex items-center justify-center">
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
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-base-content/50 mt-1">
              Account Status
            </p>
            <span className="px-3 py-1 rounded-full bg-emerald-500/12 text-emerald-600 font-bold text-sm">
              Active
            </span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full h-12 rounded-2xl bg-rose-500/8 hover:bg-rose-500/15 border border-rose-500/25 text-rose-600 font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4.5 h-4.5"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, value }) => (
  <div className="flex flex-col gap-1.5">
    <span className="text-xs font-semibold text-base-content/65 ml-0.5">
      {label}
    </span>
    <div className="h-11 px-3.5 rounded-xl bg-base-200/70 border border-base-300 text-sm font-medium text-base-content flex items-center truncate">
      {value || "—"}
    </div>
  </div>
);

export default ProfilePage;
