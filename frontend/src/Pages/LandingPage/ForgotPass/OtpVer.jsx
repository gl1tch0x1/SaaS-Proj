import { Link } from "react-router-dom";

import AuthShell from "@/Components/Auth/AuthShell";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

function OtpVer() {
  return (
    <AuthShell title="Verify Code" subtitle="An authentication code has been sent to your email.">
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="otp" className="text-sm font-medium">Enter Code</label>
          <Input type="text" id="otp" required />
        </div>
        <p className="text-sm text-muted-foreground">
          Didn&apos;t receive a code? <button type="button" className="font-medium text-primary">Resend</button>
        </p>
        <Button className="w-full" asChild>
          <Link to="/set-new-password">Verify</Link>
        </Button>
      </form>
    </AuthShell>
  )
}

export default OtpVer;

