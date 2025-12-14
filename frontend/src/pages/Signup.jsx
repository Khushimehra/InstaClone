import { useState } from "react";
import { apiRequest } from "../lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async () => {
    const res = await apiRequest("/api/auth/signup", "POST", form);
    alert(res.message);
  };

  return (
    <div className="max-w-sm mx-auto mt-10 space-y-4">
      <h2 className="text-xl font-semibold text-center">Signup</h2>

      <Input name="username" placeholder="Username" onChange={handleChange} />
      <Input name="email" placeholder="Email" onChange={handleChange} />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <Button className="w-full" onClick={handleSignup}>
        Signup
      </Button>
    </div>
  );
}
