import { useState } from "react";
import { apiRequest } from "../lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login({ setToken }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    const res = await apiRequest("/api/auth/login", "POST", form);
    localStorage.setItem("token", res.token);
    setToken(res.token);
  };

  return (
    <div className="max-w-sm mx-auto mt-20 space-y-4">
      <h2 className="text-xl font-semibold text-center">Login</h2>

      <Input name="email" placeholder="Email" onChange={handleChange} />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <Button className="w-full" onClick={handleLogin}>
        Login
      </Button>
    </div>
  );
}
