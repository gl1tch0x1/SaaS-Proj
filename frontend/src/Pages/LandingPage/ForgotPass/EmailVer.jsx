import { Link } from "react-router-dom";

import AuthShell from "@/Components/Auth/AuthShell";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

function EmailVer() {
  return (
    <AuthShell title="Forgot Password?" subtitle="Enter your email and we will send recovery instructions.">
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <Input type="email" id="email" required />
        </div>
        <Button className="w-full" asChild>
          <Link to="/verify-otp">Send Recovery Code</Link>
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Remembered your password? <Link to="/login" className="font-medium text-primary">Back to Login</Link>
        </p>
      </form>
    </AuthShell>
  )
}

export default EmailVer;

