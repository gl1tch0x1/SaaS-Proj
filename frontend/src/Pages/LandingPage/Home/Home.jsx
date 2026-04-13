import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, CheckCircle2, Gem, Rocket, ShieldCheck, Sparkles, Stars, Zap } from "lucide-react";
import { Link } from "react-router-dom";

import RevealOnScroll from "@/Components/Landing/RevealOnScroll";
import { ENABLE_STICKY_CTA, LANDING_AB_VARIANT } from "@/config/featureFlags";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";

const highlights = [
  { label: "24/7 Active Stores", value: "10K+" },
  { label: "Avg. Revenue Lift", value: "32%" },
  { label: "Checkout Speed", value: "2x Faster" },
];

const trustItems = ["No-code setup", "Live analytics", "Blazing fast UX", "Enterprise-grade security"];
const ctaVariants = [
  { title: "Launch in hours, not weeks", description: "Built to convert from day one." },
  { title: "Turn visitors into repeat buyers", description: "Smart workflows built for growth teams." },
  { title: "Run your store like a premium brand", description: "Every interaction feels polished and fast." },
];

const landingExperiments = {
  A: {
    headlinePrefix: "Make your ecommerce business",
    headlineAccent: " faster, smarter, and beautiful.",
    stickyTitle: "Ready to make your store unforgettable?",
    stickySubtitle: "Start free. Launch your premium storefront experience today.",
    primaryCta: "Get Started",
    secondaryCta: "Open Demo Dashboard",
  },
  B: {
    headlinePrefix: "Transform every visit into revenue with",
    headlineAccent: " conversion-first commerce operations.",
    stickyTitle: "Want higher conversion in the next 7 days?",
    stickySubtitle: "Start your free trial and launch high-performance campaigns instantly.",
    primaryCta: "Start Free Trial",
    secondaryCta: "See Live Product Tour",
  },
};

function Home_LandingPage() {
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [activeCtaVariant, setActiveCtaVariant] = useState(0);
  const experimentCopy = landingExperiments[LANDING_AB_VARIANT];

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setShowStickyCta(window.scrollY > 340);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveCtaVariant((prev) => (prev + 1) % ctaVariants.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="space-y-10 py-8 md:space-y-14 md:py-12">
      <RevealOnScroll>
        <section className="relative grid items-center gap-8 overflow-hidden rounded-3xl p-6 md:p-10 lg:grid-cols-2">
        <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="space-y-6">
          <Badge className="w-fit gap-1">
            <Sparkles size={14} /> Built for high-performing commerce
          </Badge>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            {experimentCopy.headlinePrefix}
            <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">{experimentCopy.headlineAccent}</span>
          </h1>
          <div className="glass inline-flex rounded-xl px-4 py-2">
            <div>
              <p className="text-sm font-semibold text-slate-800">{ctaVariants[activeCtaVariant].title}</p>
              <p className="text-xs text-slate-600">{ctaVariants[activeCtaVariant].description}</p>
            </div>
          </div>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">
            SolTech helps teams manage inventory, pricing, users, and growth from a single modern control center.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" asChild>
              <Link to="/signup">
                {experimentCopy.primaryCta} <ArrowRight className="ml-2" size={16} />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/login">{experimentCopy.secondaryCta}</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {trustItems.map((item) => (
              <div key={item} className="glass rounded-full px-3 py-1 text-xs font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>

        <Card className="premium-hover border-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-900 text-white shadow-2xl">
          <CardContent className="space-y-5 p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><Stars size={18} /> Live Business Health</h2>
            {highlights.map((item) => (
              <div key={item.label} className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur transition hover:bg-white/20">
                <p className="text-sm text-slate-200">{item.label}</p>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section id="features" className="grid gap-4 md:grid-cols-3">
        <Card className="premium-hover bg-white/80 backdrop-blur">
          <CardContent className="space-y-3 p-6">
            <BarChart3 className="text-primary" />
            <h3 className="text-lg font-semibold">Insightful Analytics</h3>
            <p className="text-sm text-muted-foreground">See revenue and user behavior with clear real-time visuals.</p>
          </CardContent>
        </Card>
        <Card className="premium-hover bg-white/80 backdrop-blur">
          <CardContent className="space-y-3 p-6">
            <Rocket className="text-primary" />
            <h3 className="text-lg font-semibold">Lightning Fast Operations</h3>
            <p className="text-sm text-muted-foreground">Optimized workflows for products, categories, and promotions.</p>
          </CardContent>
        </Card>
        <Card className="premium-hover bg-white/80 backdrop-blur">
          <CardContent className="space-y-3 p-6">
            <ShieldCheck className="text-primary" />
            <h3 className="text-lg font-semibold">Secure by Design</h3>
            <p className="text-sm text-muted-foreground">Role-focused dashboard experience with cleaner access control paths.</p>
          </CardContent>
        </Card>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section id="benefits" className="grid gap-4 lg:grid-cols-3">
        <Card className="premium-hover lg:col-span-2">
          <CardContent className="space-y-4 p-7">
            <h3 className="text-2xl font-bold">Why teams switch to SOLTECH</h3>
            <p className="text-muted-foreground">
              Most ecommerce dashboards feel complex and outdated. SOLTECH gives your team a premium operational experience with speed, clarity, and conversion-first workflows.
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {["One unified command center", "Faster team onboarding", "Less manual operations", "Higher campaign conversion"].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-lg bg-muted/40 px-3 py-2 text-sm">
                  <CheckCircle2 size={16} className="text-primary" /> {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="premium-hover border-0 bg-gradient-to-br from-primary to-violet-500 text-white">
          <CardContent className="space-y-3 p-7">
            <Gem />
            <h3 className="text-xl font-bold">Premium Experience</h3>
            <p className="text-sm text-indigo-100">Modern visuals, smooth interactions, and polished workflows that impress customers and internal teams alike.</p>
          </CardContent>
        </Card>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section id="pricing" className="rounded-3xl border bg-white/70 p-6 shadow-sm backdrop-blur md:p-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-primary">Ready to scale faster?</p>
            <h3 className="text-3xl font-bold tracking-tight">Launch a stunning commerce experience today.</h3>
          </div>
          <Button size="lg" className="premium-hover" asChild>
            <Link to="/signup">
              Start Free Trial <Zap className="ml-2" size={16} />
            </Link>
          </Button>
        </div>
        </section>
      </RevealOnScroll>

      {ENABLE_STICKY_CTA && (
        <div
          className={`fixed bottom-4 left-1/2 z-50 w-[min(760px,92vw)] -translate-x-1/2 transition-all duration-300 ${
            showStickyCta ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
          }`}
        >
          <div className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3 shadow-2xl">
            <div>
              <p className="text-sm font-semibold text-slate-800">{experimentCopy.stickyTitle}</p>
              <p className="text-xs text-slate-600">{experimentCopy.stickySubtitle}</p>
            </div>
            <Button size="sm" asChild>
              <Link to="/signup">{experimentCopy.primaryCta}</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home_LandingPage
