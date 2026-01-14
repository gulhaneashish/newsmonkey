import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setError("No account found. Please register first.");
      return;
    }

    if (
      storedUser.email !== email ||
      storedUser.password !== password
    ) {
      setError("Invalid credentials");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    navigate("/");
  };

 return (
  <div className="auth-page">
    <form className="auth-card" onSubmit={handleSubmit}>
      <h2>Welcome Back</h2>
      <p>Sign in to continue</p>

      {error && <div className="auth-error">{error}</div>}

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>

      <p className="auth-footer">
        Don’t have an account? <Link to="/register">Register</Link>
      </p>
    </form>
  </div>
);
}
