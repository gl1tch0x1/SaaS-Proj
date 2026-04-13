import React from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

import AuthShell from "@/Components/Auth/AuthShell";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

function SetPass() {
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const password = watch("password");

    const onSubmit = (data) => {
        console.log(data);
        // Handle form submission
    };
    return (
    <AuthShell title="Set New Password" subtitle="Create a strong password for your account.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">Create Password</label>
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} id="password" {...register("password", { required: true })} />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="confirm_password" className="text-sm font-medium">Re-enter Password</label>
          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm_password"
              {...register("confirm_password", { required: true, validate: (value) => value === password || "Passwords do not match" })}
            />
            <button type="button" onClick={() => setShowConfirmPassword((prev) => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
          {errors.confirm_password && <p className="text-xs text-red-500">{errors.confirm_password.message}</p>}
        </div>
        <Button type="submit" className="w-full" asChild>
          <Link to="/login">Save Password</Link>
        </Button>
      </form>
    </AuthShell>
  )
}

export default SetPass;

