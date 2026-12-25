import React, { useState } from "react";
import Input from "../../components/__form_elements/Input";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { registerUser } from "../../redux/features/auth";
import { Link, useNavigate } from "react-router";
import Submit_btn from "../../components/__form_elements/Submit_btn";
import { validator } from "../../utils/validator";
import AuthBrandPanel from "./AuthBrandPanel";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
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

    await toast.promise(dispatch(registerUser(formData)).unwrap(), {
      loading: "Creating account...",
      success: () => {
        navigate("/", { replace: true });
        return "Account created successfully!";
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
              Create account
            </h1>
            <p className="text-sm text-base-content/60 mt-1.5">
              Get started with Smart Notes AI.
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Input
              name="name"
              placeholder="Your name"
              type="text"
              value={formData.name}
              onChange={onChange}
              label="Name"
              error={fromError?.name}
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
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              }
            />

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
              placeholder="Create a password"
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
              <Submit_btn
                type="submit"
                loading={loading}
                text="Create account"
              />
            </div>
          </form>

          <p className="text-center text-sm text-base-content/65 mt-6">
            Have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-primary hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
