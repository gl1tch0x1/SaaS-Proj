import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

import { Button } from "@/Components/ui/button";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-background/95 backdrop-blur-lg">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles size={18} />
          </div>
          SOLTECH
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
            Features
          </a>
          <a href="#benefits" className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
            Benefits
          </a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
            Pricing
          </a>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
