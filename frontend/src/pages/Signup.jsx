import "./Signup.css";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import api from "../services/api";

const Signup = () => {
    const navigate = useNavigate();

    // ==========================
    // Form State
    // ==========================
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    // ==========================
    // UI State
    // ==========================
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // ==========================
    // Validation State
    // ==========================
    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [usernameAvailable, setUsernameAvailable] = useState(null);
    const [emailAvailable, setEmailAvailable] = useState(null);

    // ==========================
    // Username Validation
    // ==========================
    const validateUsername = (username) => {
        if (!username) return "";
        if (username.length < 3) {
            return "Username must be at least 3 characters.";
        }
        if (username.length > 20) {
            return "Username cannot exceed 20 characters.";
        }
        if (!/^[a-z0-9_]+$/.test(username)) {
            return "Only lowercase letters, numbers and underscores are allowed.";
        }
        return "";
    };

    // ==========================
    // Email Validation
    // ==========================
    const validateEmail = (email) => {
        if (!email) return "";
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(email)) {
            return "Enter a valid email address.";
        }
        return "";
    };

    // ==========================
    // Password Validation
    // ==========================
    const validatePassword = (password) => {
        if (!password) return "";
        if (password.length < 8) {
            return "Password must be at least 8 characters.";
        }
        if (!/[A-Z]/.test(password)) {
            return "Must contain one uppercase letter.";
        }
        if (!/[a-z]/.test(password)) {
            return "Must contain one lowercase letter.";
        }
        if (!/[0-9]/.test(password)) {
            return "Must contain one number.";
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            return "Must contain one special character.";
        }
        return "";
    };

    // ==========================
    // Password Checklist
    // ==========================
    const passwordChecks = {
        length: form.password.length >= 8,
        uppercase: /[A-Z]/.test(form.password),
        lowercase: /[a-z]/.test(form.password),
        number: /[0-9]/.test(form.password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(form.password),
    };

    // ==========================
    // Confirm Password Validation
    // ==========================
    const validateConfirmPassword = (confirmPassword, password) => {
        if (!confirmPassword) return "";
        if (confirmPassword !== password) {
            return "Passwords do not match.";
        }
        return "";
    };

    // ==========================
    // Check Username Availability
    // ==========================
    useEffect(() => {
        const checkUsername = async () => {
            if (errors.name || form.name.length < 3) {
                setUsernameAvailable(null);
                return;
            }
            try {
                const res = await api.get(
                    `/auth/check-username/${form.name}`
                );
                setUsernameAvailable(res.data.available);
            } catch {
                setUsernameAvailable(null);
            }
        };

        const timer = setTimeout(checkUsername, 500);
        return () => clearTimeout(timer);
    }, [form.name, errors.name]);

    // ==========================
    // Check Email Availability
    // ==========================
    useEffect(() => {
        const checkEmail = async () => {
            if (errors.email || !form.email) {
                setEmailAvailable(null);
                return;
            }
            try {
                const res = await api.get(
                    `/auth/check-email/${form.email}`
                );
                setEmailAvailable(res.data.available);
            } catch {
                setEmailAvailable(null);
            }
        };

        const timer = setTimeout(checkEmail, 500);
        return () => clearTimeout(timer);
    }, [form.email, errors.email]);

    // ==========================
    // Handle Input Change
    // ==========================
    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === "name" || name === "email") {
            value = value.toLowerCase();
        }

        const updatedForm = {
            ...form,
            [name]: value,
        };

        setForm(updatedForm);

        let error = "";
        switch (name) {
            case "name":
                error = validateUsername(value);
                break;
            case "email":
                error = validateEmail(value);
                break;
            case "password":
                error = validatePassword(value);
                break;
            case "confirmPassword":
                error = validateConfirmPassword(
                    value,
                    updatedForm.password
                );
                break;
            default:
                break;
        }

        setErrors({
            ...errors,
            [name]: error,
            confirmPassword:
                name === "password"
                    ? validateConfirmPassword(
                          updatedForm.confirmPassword,
                          value
                      )
                    : name === "confirmPassword"
                    ? error
                    : errors.confirmPassword,
        });

        if (name === "name") {
            setUsernameAvailable(null);
        }
        if (name === "email") {
            setEmailAvailable(null);
        }
    };

    // ==========================
    // Handle Signup
    // ==========================
    const handleSubmit = async (e) => {
        e.preventDefault();

        const usernameError = validateUsername(form.name);
        const emailError = validateEmail(form.email);
        const passwordError = validatePassword(form.password);
        const confirmPasswordError = validateConfirmPassword(
            form.confirmPassword,
            form.password
        );

        setErrors({
            name: usernameError,
            email: emailError,
            password: passwordError,
            confirmPassword: confirmPasswordError,
        });

        if (
            usernameError ||
            emailError ||
            passwordError ||
            confirmPasswordError ||
            usernameAvailable === false ||
            emailAvailable === false
        ) {
            toast.error("Please fix the highlighted fields.");
            return;
        }

        try {
            setLoading(true);
            const res = await api.post(
                "/auth/register",
                {
                    name: form.name.trim(),
                    email: form.email.trim(),
                    password: form.password,
                }
            );

            toast.success(
                res.data.message ||
                "Account created successfully."
            );
            navigate("/login");
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h1>Create Account</h1>
                <p>
                    AI Powered Gmail Phishing Analyzer
                </p>

                <form onSubmit={handleSubmit}>
                    {/* Username */}
                    <div className="input-group">
                        <FaUser className="left-icon" />
                        <input
                            type="text"
                            name="name"
                            placeholder="Username"
                            value={form.name}
                            onChange={handleChange}
                            className={
                                errors.name
                                    ? "error"
                                    : usernameAvailable
                                    ? "success"
                                    : ""
                            }
                            required
                        />
                    </div>

                    {errors.name ? (
                        <p className="error-text">
                            {errors.name}
                        </p>
                    ) : usernameAvailable === false ? (
                        <p className="error-text">
                            Username is already taken.
                        </p>
                    ) : usernameAvailable === true &&
                      form.name.length >= 3 ? (
                        <p className="success-text">
                            ✓ Username is available.
                        </p>
                    ) : null}

                    {/* Email */}
                    <div className="input-group">
                        <FaEnvelope className="left-icon" />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleChange}
                            className={
                                errors.email
                                    ? "error"
                                    : emailAvailable
                                    ? "success"
                                    : ""
                            }
                            required
                        />
                    </div>

                    {errors.email ? (
                        <p className="error-text">
                            {errors.email}
                        </p>
                    ) : emailAvailable === false ? (
                        <p className="error-text">
                            An account with this email already exists.
                        </p>
                    ) : emailAvailable === true &&
                      form.email ? (
                        <p className="success-text">
                            ✓ Email is available.
                        </p>
                    ) : null}

                    {/* Password */}
                    <div className="input-group">
                        <FaLock className="left-icon" />
                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            name="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            className={
                                errors.password
                                    ? "error"
                                    : passwordChecks.length &&
                                      passwordChecks.uppercase &&
                                      passwordChecks.lowercase &&
                                      passwordChecks.number &&
                                      passwordChecks.special
                                    ? "success"
                                    : ""
                            }
                            required
                        />
                        <span
                            className="toggle-password"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword ? (
                                <FaEyeSlash className="eye-icon" />
                            ) : (
                                <FaEye className="eye-icon" />
                            )}
                        </span>
                    </div>

                    {form.password && (
                        <div className="password-checklist">
                            <p className={passwordChecks.length ? "valid" : "invalid"}>
                                {passwordChecks.length ? "✓" : "✗"} At least 8 characters
                            </p>
                            <p className={passwordChecks.uppercase ? "valid" : "invalid"}>
                                {passwordChecks.uppercase ? "✓" : "✗"} One uppercase letter
                            </p>
                            <p className={passwordChecks.lowercase ? "valid" : "invalid"}>
                                {passwordChecks.lowercase ? "✓" : "✗"} One lowercase letter
                            </p>
                            <p className={passwordChecks.number ? "valid" : "invalid"}>
                                {passwordChecks.number ? "✓" : "✗"} One number
                            </p>
                            <p className={passwordChecks.special ? "valid" : "invalid"}>
                                {passwordChecks.special ? "✓" : "✗"} One special character
                            </p>
                        </div>
                    )}

                    {/* Confirm Password */}
                    <div className="input-group">
                        <FaLock className="left-icon" />
                        <input
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            className={
                                errors.confirmPassword
                                    ? "error"
                                    : form.confirmPassword &&
                                      form.confirmPassword === form.password
                                    ? "success"
                                    : ""
                            }
                            required
                        />
                        <span
                            className="toggle-password"
                            onClick={() =>
                                setShowConfirmPassword(
                                    !showConfirmPassword
                                )
                            }
                        >
                            {showConfirmPassword ? (
                                <FaEyeSlash className="eye-icon" />
                            ) : (
                                <FaEye className="eye-icon" />
                            )}
                        </span>
                    </div>

                    {errors.confirmPassword ? (
                        <p className="error-text">
                            {errors.confirmPassword}
                        </p>
                    ) : form.confirmPassword &&
                      form.confirmPassword === form.password ? (
                        <p className="success-text">
                            ✓ Passwords match.
                        </p>
                    ) : null}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"}
                    </button>
                </form>

                <p className="bottom-text">
                    Already have an account?{" "}
                    <Link to="/login">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;