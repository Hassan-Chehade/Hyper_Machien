import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, Card, Field } from "../components/ui";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        navigate("/login");
      } else {
        setError(data.message);
      }
    } catch {
      setError("Something went wrong");
    }
  };

  return (
    <div className="page min-h-screen flex justify-center items-center">
      <Card className="w-full max-w-sm p-6 md:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h1 className="title-page text-center">Register</h1>

          {error && <p className="text-sm text-danger text-center">{error}</p>}

          <Field
            label="Username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <Field
            label="Email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Field
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="w-full">
            Create Account
          </Button>

          {/* Login Link */}
          <p className="text-center text-sm text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Register;
