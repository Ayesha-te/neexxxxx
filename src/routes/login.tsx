import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiRequest, readSession, writeSession, type AppUser } from "@/lib/api";
import { pageTitle } from "@/lib/brand";
import { useSiteBrand } from "@/lib/useSiteBrand";
import { getAdminWhatsAppLink } from "@/lib/whatsapp";

type SiteInfoResponse = {
  adminWhatsApp?: string;
};

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: pageTitle("Login") }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [siteInfo, setSiteInfo] = useState<SiteInfoResponse | null>(null);
  const brand = useSiteBrand();

  useEffect(() => {
    if (readSession()?.token) {
      void navigate({ to: "/dashboard" });
    }
  }, [navigate]);

  useEffect(() => {
    void apiRequest<SiteInfoResponse>("/public/site-info").then(setSiteInfo).catch(() => null);
  }, []);

  return (
    <div className="min-h-screen grid lg:grid-cols-2 gradient-hero">
      <div className="hidden flex-col justify-between p-12 lg:flex">
        <Link to="/" className="w-fit">
          <BrandLockup titleClassName="text-lg font-bold" subtitleClassName="tracking-[0.22em]" />
        </Link>
        <div className="max-w-md space-y-4">
          <h2 className="text-4xl font-bold leading-tight">
            Welcome back to your <span className="text-gradient-gold">earning system</span>.
          </h2>
          <p className="text-muted-foreground">
            Check your plans, Rise Coins, rewards, withdrawals, and 3-step referral income in one
            place.
          </p>
        </div>
        <div className="text-xs text-muted-foreground">
          (c) 2026 {brand.name}. All rights reserved.
        </div>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12">
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            setSubmitting(true);
            try {
              const response = await apiRequest<{ token: string; user: AppUser }>("/auth/login", {
                method: "POST",
                body: { email, password },
              });

              if (response.user.role === "admin") {
                toast.error("Use the admin panel to sign in with admin credentials.");
                return;
              }

              writeSession(response);
              toast.success("Welcome back!");
              await navigate({ to: "/dashboard" });
            } catch (error) {
              toast.error(error instanceof Error ? error.message : "Unable to sign in.");
            } finally {
              setSubmitting(false);
            }
          }}
          className="glass w-full max-w-md space-y-5 rounded-2xl p-8"
        >
          <div>
            <h1 className="text-2xl font-bold">Sign in</h1>
            <p className="text-sm text-muted-foreground">Enter your credentials to continue.</p>
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              required
              placeholder="you@nexo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label>Password</Label>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                Your account phone number is your password
              </span>
              <Link to="/forgot-password" className="text-xs text-gold hover:underline">
                Forgot?
              </Link>
            </div>
            <Input
              type="password"
              required
              placeholder="Enter account phone number"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="gradient-primary h-11 w-full text-primary-foreground glow"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-center text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Registration is currently handled by Admin.</p>
            <p className="mt-1">Please contact Admin to request your account and receive your login details.</p>
          </div>
          <a
            href={getAdminWhatsAppLink(
              siteInfo?.adminWhatsApp,
              "Hi, I'm contacting NexoRise Admin from the login page. I need help with: ",
            )}
            target="_blank"
            rel="noreferrer"
            className="glass mx-auto flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <MessageCircle className="size-3.5 text-gold" />
            Need help? Chat with Admin on WhatsApp
          </a>
        </form>
      </div>
    </div>
  );
}
