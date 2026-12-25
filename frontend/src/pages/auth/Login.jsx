import React, { useState } from "react";
import Input from "../../components/__form_elements/Input";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../../redux/features/auth";
import Submit_btn from "../../components/__form_elements/Submit_btn";
import { validator } from "../../utils/validator";
import AuthBrandPanel from "./AuthBrandPanel";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [fromError, setFormError] = useState(null);

  const { loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setFormError((p) => ({ ...p, [name]: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const { errors, validate } = validator(formData);

    if (validate) {
      setFormError(errors);
      return;
    }

    await toast.promise(dispatch(loginUser(formData)).unwrap(), {
      loading: "Signing in...",
      success: () => {
        navigate("/", { replace: true });
        return "Welcome back!";
      },
      error: (err) => err,
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-base-100 rounded-3xl border border-base-300 shadow-xl shadow-primary/5 overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-fade-in">
        <AuthBrandPanel />

        {/* Right form panel */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-base-content">
              Log in
            </h1>
            <p className="text-sm text-base-content/60 mt-1.5">
              Welcome back! Please log in to your account.
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Input
              name="email"
              placeholder="you@example.com"
              type="email"
              value={formData.email}
              onChange={onChange}
              label="Email"
              error={fromError?.email}
              icon={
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
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              }
            />

            <Input
              name="password"
              placeholder="Enter your password"
              type="password"
              value={formData.password}
              onChange={onChange}
              label="Password"
              error={fromError?.password}
              icon={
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
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            <div className="pt-2">
              <Submit_btn type="submit" loading={loading} text="Log in" />
            </div>
          </form>

          <p className="text-center text-sm text-base-content/65 mt-6">
            New here?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
