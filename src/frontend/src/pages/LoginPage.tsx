import { Button } from "@/components/ui/button";
import { Loader2, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function LoginPage() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-card/30 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-sm w-full"
        data-ocid="login.panel"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="rounded-2xl overflow-hidden border border-border shadow-xl bg-card p-2">
            <img
              src="/assets/uploads/whatsapp_image_2026-03-24_at_12.17.32_pm-019d233d-f8b5-75eb-9800-1cd2af7b1ef3-1.jpeg"
              alt="Foot Rush"
              className="h-20 w-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Tagline card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center space-y-2"
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Step into Style
          </h1>
          <p className="text-muted-foreground text-sm">
            Sign in to explore our exclusive collection of premium footwear.
          </p>
        </motion.div>

        {/* Sign in card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full bg-card border border-border rounded-2xl p-6 shadow-lg space-y-4"
        >
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-3.5 w-3.5 text-primary" />
            <span>Secure authentication via Internet Identity</span>
          </div>

          <Button
            className="w-full h-11 text-sm font-semibold tracking-wide"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="login.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In with Internet Identity"
            )}
          </Button>

          <p className="text-center text-[11px] text-muted-foreground/70 leading-relaxed">
            By signing in, you agree to our terms and privacy policy. Your
            identity is secured by the Internet Computer.
          </p>
        </motion.div>

        {/* Footer attribution */}
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()}{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
