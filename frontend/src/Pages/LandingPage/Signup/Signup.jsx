import React from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthShell from "@/Components/Auth/AuthShell";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { auth } from "@/lib/firebaseClient";
import { apiClient } from "@/lib/apiClient";

function Signup() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [serverError, setServerError] = React.useState("");
    const navigate = useNavigate();

    const password = watch("password");

    const onSubmit = async (data) => {
        try {
          setLoading(true);
          setServerError("");
          const credential = await createUserWithEmailAndPassword(auth, data.email, data.password);
          await updateProfile(credential.user, {
            displayName: `${data.first_name} ${data.last_name}`.trim()
          });
          const token = await credential.user.getIdToken();
          localStorage.setItem("auth_token", token);
          await apiClient.post("/auth/sync-user", {
            name: `${data.first_name} ${data.last_name}`.trim(),
            phone: data.phone,
            email: data.email
          });
          navigate("/dashboard");
        } catch (error) {
          setServerError(error.message || "Unable to create account");
        } finally {
          setLoading(false);
        }
    };

  return (
    <AuthShell title="Sign up" subtitle="Get started with your SOLTECH workspace in minutes.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="first_name" className="text-sm font-medium">First Name</label>
            <Input id="first_name" type="text" {...register("first_name", { required: true })} />
            {errors.first_name && <p className="text-xs text-red-500">First name is required</p>}
          </div>
          <div className="space-y-2">
            <label htmlFor="last_name" className="text-sm font-medium">Last Name</label>
            <Input id="last_name" type="text" {...register("last_name", { required: true })} />
            {errors.last_name && <p className="text-xs text-red-500">Last name is required</p>}
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <Input id="email" type="email" {...register("email", { required: true })} />
          {errors.email && <p className="text-xs text-red-500">Email is required</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="phone_number" className="text-sm font-medium">Phone Number</label>
          <Input id="phone_number" type="text" {...register("phone", { required: true })} />
          {errors.phone && <p className="text-xs text-red-500">Phone number is required</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <div className="relative">
            <Input id="password" type={showPassword ? "text" : "password"} {...register("password", { required: true, minLength: 8 })} />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-red-500">Minimum 8 characters required</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="confirm_password" className="text-sm font-medium">Confirm Password</label>
          <div className="relative">
            <Input
              id="confirm_password"
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirm_password", { required: true, validate: (value) => value === password || "Passwords do not match" })}
            />
            <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
          {errors.confirm_password && <p className="text-xs text-red-500">{errors.confirm_password.message}</p>}
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" {...register("terms", { required: true })} />
          I agree to Terms and Privacy Policy
        </label>
        {errors.terms && <p className="text-xs text-red-500">Please accept to continue</p>}
        {serverError && <p className="text-xs text-red-500">{serverError}</p>}
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-medium text-primary">Login</Link>
        </p>
      </form>
    </AuthShell>
  );
}

export default Signup;
