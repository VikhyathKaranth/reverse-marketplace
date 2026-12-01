import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { getApiErrorMessage } from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await loginUser({ email, password });
      navigate("/profile", { replace: true });
    } catch (loginError) {
      setError(getApiErrorMessage(loginError, "Could not sign in. Check that the Node API is running."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading"><div><p className="eyebrow">WELCOME BACK</p><h1>Sign in</h1><p>Pick up where your next exchange left off.</p></div></div>
      <form onSubmit={handleLogin}>
        <label>Email<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        {error && <p className="error-message" role="alert">{error}</p>}
        <button type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
      </form>
      <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
    </section>
  );
}

export default Login;
