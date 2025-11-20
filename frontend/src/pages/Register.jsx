import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { setToken, setUser } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async event => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch("/auth/register", { method: "POST", body: values });
      setToken(data.token);
      setUser(data.user);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 text-midnight">
      <form onSubmit={handleSubmit} className="bg-white border border-lavender/40 rounded-2xl p-6 w-full max-w-md space-y-4 shadow-pastel">
        <h1 className="text-2xl font-semibold text-center text-midnight">Create Account</h1>
        {error && <p className="text-rose-500 text-sm text-center">{error}</p>}
        <input
          className="w-full bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
          placeholder="Name"
          value={values.name}
          onChange={e => setValues(v => ({ ...v, name: e.target.value }))}
          required
        />
        <input
          type="email"
          className="w-full bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
          placeholder="Email"
          value={values.email}
          onChange={e => setValues(v => ({ ...v, email: e.target.value }))}
          required
        />
        <input
          type="password"
          className="w-full bg-blush/60 border border-babyPink/60 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brandBlue/40"
          placeholder="Password"
          value={values.password}
          onChange={e => setValues(v => ({ ...v, password: e.target.value }))}
          required
        />
        <button className="w-full bg-brandBlue py-2 rounded-full font-semibold text-white shadow-pastel" disabled={loading} type="submit">
          {loading ? "Creating..." : "Register"}
        </button>
        <p className="text-center text-sm text-midnight/70">
          Already have an account? <Link className="text-brandBlue font-semibold" to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
}