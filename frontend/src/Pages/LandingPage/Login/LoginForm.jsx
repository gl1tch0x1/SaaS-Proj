import React from "react";
import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthShell from "@/Components/Auth/AuthShell";
import { apiClient } from "@/lib/apiClient";
import { auth } from "@/lib/firebaseClient";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [serverError, setServerError] = React.useState("");

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setServerError("");
      const credential = await signInWithEmailAndPassword(auth, data.email, data.password);
      const token = await credential.user.getIdToken();
      localStorage.setItem("auth_token", token);
      await apiClient.post("/auth/sync-user", {});
      navigate("/dashboard");
    } catch (error) {
      setServerError(error.message || "Unable to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Login" subtitle="Login to access your account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <Input type="email" id="email" {...register("email", { required: true })} />
          {errors.email && <p className="text-xs text-red-500">Email is required</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} id="password" {...register("password", { required: true })} />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-red-500">Password is required</p>}
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" {...register("remember")} />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-primary">Forgot Password?</Link>
        </div>
        {serverError && <p className="text-xs text-red-500">{serverError}</p>}
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account? <Link to="/signup" className="font-medium text-primary">Sign up</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export default LoginForm;
