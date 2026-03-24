import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { login, isLoggingIn, isLoginSuccess } = useInternetIdentity();

  const handleLogin = async () => {
    await login();
    if (isLoginSuccess) {
      toast.success("Welcome back!");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm" data-ocid="auth.dialog">
        <DialogHeader>
          <DialogTitle className="text-center font-bold uppercase tracking-wider text-xl">
            Sign In
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8" />
            </div>
            <p className="text-sm text-muted-foreground">
              Sign in securely with Internet Identity — no password required.
            </p>
          </div>

          <Button
            className="w-full uppercase font-bold tracking-wider"
            size="lg"
            onClick={handleLogin}
            disabled={isLoggingIn}
            data-ocid="auth.submit_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
