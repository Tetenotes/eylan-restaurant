"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      router.replace("/admin/reservations");
    } catch {
      setMessage("Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <p className="admin-eyebrow">Administration</p>
        <h1>Admin Login</h1>
        <p className="admin-description">
          Sign in to review and manage guest reservations.
        </p>

        <label htmlFor="admin-email">Email address</label>
        <input
          id="admin-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        {message && <p className="admin-error">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <style jsx>{`
        .admin-login-page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 24px;
          background: #f5f4f1;
        }

        .admin-login-card {
          width: 100%;
          max-width: 430px;
          padding: 40px;
          background: white;
          border: 1px solid #e8e5df;
          border-radius: 12px;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.06);
        }

        .admin-eyebrow {
          color: #98764a;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        h1 {
          margin: 12px 0;
          font-size: 30px;
          color: #20201e;
        }

        .admin-description {
          margin-bottom: 28px;
          color: #777;
          line-height: 1.6;
        }

        label {
          display: block;
          margin: 18px 0 8px;
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }

        input {
          width: 100%;
          padding: 13px;
          border: 1px solid #ddd;
          border-radius: 6px;
          outline: none;
          font: inherit;
        }

        input:focus {
          border-color: #98764a;
        }

        button {
          width: 100%;
          margin-top: 24px;
          padding: 14px;
          border: 0;
          border-radius: 6px;
          background: #252522;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .admin-error {
          margin-top: 16px;
          color: #b42318;
          font-size: 14px;
        }

        @media (max-width: 480px) {
          .admin-login-card {
            padding: 28px 22px;
          }
        }
      `}</style>
    </main>
  );
}