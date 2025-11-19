import { useState } from "react";
import { useRouter } from "next/router";
import { getApiClient } from "../services/api";

export default function LoginPage() {
  const router = useRouter();
  const api = getApiClient();

  const [email, setEmail] = useState("gilang@admin.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.post("/auth/login", { email, password });

      if (typeof window !== "undefined") {
        window.localStorage.setItem("token", res.data.token);
      }

      router.push("/products");
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err?.response?.data?.message ||
          "Login gagal, cek kembali email dan password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="auth-title">Login Mini Ecommerce</h1>
          <p className="auth-subtitle">
            Masuk menggunakan akun demo untuk mencoba sistem.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-field">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@contoh.com"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
            />
          </div>

          {errorMsg && <p className="form-error">{errorMsg}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Memproses..." : "Masuk"}
          </button>

          <p className="auth-footnote">
            Demo akun: gilang@admin.com / password123
          </p>
        </form>
      </div>
    </div>
  );
}
