import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

import useAuth from "../../../hooks/useAuth";
import { getDashboardPath } from "../../../utils/authUtils";

const LoginForm = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [errors, setErrors] = useState({});

    const handleChange = (event) => {
        const { name, value, checked, type } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));

        setError("");
        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        setErrors({});

        try {
            const user = await login(form);

            const dashboard = getDashboardPath(user);

            if (dashboard === "/unauthorized") {
                setError("Your account does not have an assigned system role.");
                return;
            }

            navigate(dashboard, { replace: true });
        } catch (exception) {
            const response = exception.response?.data;

            if (response?.errors) {
                setErrors(response.errors);
            }

            setError(
                response?.message ||
                exception.message ||
                "Unable to sign in. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {error && (
                <div className="alert alert-danger py-2 small">
                    {error}
                </div>
            )}

            <div className="mb-4">
                <label className="form-label fw-semibold">
                    Email Address
                </label>

                <div className="login-field">
                    <Mail size={19} />

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        autoComplete="username"
                        required
                        disabled={loading}
                    />
                </div>

                {errors.email?.[0] && (
                    <small className="text-danger">
                        {errors.email[0]}
                    </small>
                )}
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">
                    Password
                </label>

                <div className="login-field">
                    <LockKeyhole size={19} />

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        disabled={loading}
                    />

                    <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() =>
                            setShowPassword((previous) => !previous)
                        }
                        aria-label={
                            showPassword ? "Hide password" : "Show password"
                        }
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />}
                    </button>
                </div>

                {errors.password?.[0] && (
                    <small className="text-danger">
                        {errors.password[0]}
                    </small>
                )}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                    <input
                        id="remember"
                        type="checkbox"
                        name="remember"
                        checked={form.remember}
                        onChange={handleChange}
                        className="form-check-input"
                        disabled={loading}
                    />

                    <label
                        htmlFor="remember"
                        className="form-check-label small"
                    >
                        Remember me
                    </label>
                </div>

                <a
                    href="/forgot-password"
                    className="login-forgot-link"
                >
                    Forgot password?
                </a>
            </div>

            <button
                type="submit"
                className="btn login-submit w-100"
                disabled={loading}
            >
                {loading ? "Authenticating..." : "Sign In"}
            </button>
        </form>
    );
};

export default LoginForm;