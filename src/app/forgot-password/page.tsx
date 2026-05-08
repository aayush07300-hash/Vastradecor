"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
      <AnimatedSection className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold tracking-tight mb-2">Reset your password</h1>
          <p className="text-sm text-muted">Enter your email and we&apos;ll send you a reset link</p>
        </div>
        <div className="bg-card rounded-2xl p-8">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={28} className="text-success" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Check your email</h2>
              <p className="text-sm text-muted mb-6">We&apos;ve sent a password reset link to <strong>{email}</strong></p>
              <Link href="/login" className="btn-primary text-sm">Back to Sign In</Link>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full pl-10 pr-4 py-3 bg-cream border border-border rounded-xl text-sm outline-none focus:border-charcoal transition-colors" />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full text-sm">
                Send Reset Link <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
        <p className="text-center mt-6">
          <Link href="/login" className="text-sm text-muted hover:text-charcoal flex items-center justify-center gap-2 transition-colors">
            <ArrowLeft size={14} /> Back to Sign In
          </Link>
        </p>
      </AnimatedSection>
    </div>
  );
}
