import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { getApiErrorMessage } from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await registerUser({ name, email, password });
      navigate("/profile", { replace: true });
    } catch (registerError) {
      setError(getApiErrorMessage(registerError, "Could not create your account. Check that the Node API is running."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-wrap page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">MAKE THE FIRST MOVE</p>
          <h1>Create an account</h1>
          <p>Join the community and start finding useful exchanges.</p>
        </div>
      </div>
      <form onSubmit={handleRegister}>
        <label>
          Full name
          <input
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="auth-switch">
        Already registered? <Link to="/login">Sign in</Link>
      </p>
    </section>
  );
}

export default Register;
