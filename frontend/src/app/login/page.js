
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import API_BASE_URL from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { refreshUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      const loggedInUser = await refreshUser();

      if (!loggedInUser) {
        throw new Error("Login successful, but user details could not be loaded.");
      }

      setPassword("");

      // Redirect according to user role
    const role = loggedInUser.role?.toLowerCase();

if (role === "homeowner" || role === "investor") {
  router.replace("/dashboard");
} else if (role === "admin") {
  throw new Error("Admin dashboard is not available yet.");
} else {
  throw new Error("Invalid user role. Please contact support.");
}
    } catch (error) {
      setMessage(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <a href="/" className={styles.backLink}>
          ← Back to Home
        </a>

        <h1>Welcome Back</h1>

        <p className={styles.subtitle}>
          Login to your EquiHome account
        </p>

        <form className={styles.form} onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className={styles.showButton}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {message && (
            <p
              style={{
                color: "red",
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className={styles.registerText}>
          Don't have an account?{" "}
          <a href="/register">Register</a>
        </p>
      </div>
    </main>
  );
}
