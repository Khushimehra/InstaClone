import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async () => {
    const res = await apiRequest("/api/auth/signup", "POST", form);
    alert(res.message);
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gray-100">
      <div className="w-full max-w-sm space-y-4">
        {/* Signup Card */}
        <Card className="max-w-sm mx-auto">
          <CardHeader className="text-center pt-8 pb-6">
            <CardTitle className="text-4xl font-semibold tracking-tight">
              InstaClone
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 px-10">
            <Input
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className="h-10 bg-[#fafafa] border-gray-300 text-sm"
            />

            <Input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="h-10 bg-[#fafafa] border-gray-300 text-sm"
            />

            <Input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="h-10 bg-[#fafafa] border-gray-300 text-sm"
            />
          </CardContent>

          <CardFooter className="px-8 pb-8">
            <Button
              onClick={handleSignup}
              className="w-full h-10 bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold"
            >
              Sign up
            </Button>
          </CardFooter>
        </Card>

        {/* Login Link */}
        <p className="text-sm text-gray-700 text-center">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-[#0095f6] font-semibold hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
