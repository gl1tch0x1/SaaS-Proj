const envVariant = (import.meta.env.VITE_LANDING_AB_VARIANT || "A").toUpperCase();
const queryVariant =
  typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("variant")?.toUpperCase()
    : undefined;

export const LANDING_AB_VARIANT = queryVariant === "A" || queryVariant === "B" ? queryVariant : envVariant === "B" ? "B" : "A";
export const ENABLE_STICKY_CTA = import.meta.env.VITE_ENABLE_STICKY_CTA !== "false";
