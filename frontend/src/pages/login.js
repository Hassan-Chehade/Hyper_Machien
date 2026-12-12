import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../components/AuthContext";
import { Button, Card, Field } from "../components/ui";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth(); // make sure this sends { username, password } to backend
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await login(username, password);

      if (result.success) {
        // role is inside result.user
        if (result.user.role === "admin") navigate("/admin");
        else navigate("/"); // normal users go to homepage
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="page min-h-screen flex justify-center items-center">
      <Card className="w-full max-w-sm p-6 md:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h1 className="title-page text-center">Login</h1>

          {error && <p className="text-sm text-danger text-center">{error}</p>}

          <Field
            label="Username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
          <Field
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <Button type="submit" className="w-full">
            Login
          </Button>

          <p className="text-center text-sm text-muted">
            Don’t have an account?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Register here
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Login;
