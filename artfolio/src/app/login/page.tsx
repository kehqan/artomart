"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left — Decorative Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-canvas-900/30 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-accent-500/[0.04] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent-500/[0.03] rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>
        <div className="relative text-center px-12">
          <Link href="/" className="flex items-center gap-3 justify-center mb-10">
            <div className="w-10 h-10 bg-accent-500 flex items-center justify-center">
              <span className="font-display text-canvas-950 text-xl leading-none">A</span>
            </div>
            <span className="font-display text-2xl text-canvas-50">Artfolio</span>
          </Link>
          <p className="font-display text-3xl text-canvas-100 leading-snug">
            Welcome back to
            <br />
            <span className="text-accent-400">your studio.</span>
          </p>
          <p className="text-canvas-500 mt-4 max-w-sm mx-auto">
            Your artworks, collections, and portfolio are waiting for you.
          </p>
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2.5 mb-12">
            <div className="w-8 h-8 bg-accent-500 flex items-center justify-center">
              <span className="font-display text-canvas-950 text-lg leading-none">A</span>
            </div>
            <span className="font-display text-xl text-canvas-50">Artfolio</span>
          </Link>

          <h1 className="font-display text-3xl text-canvas-50">Log In</h1>
          <p className="text-canvas-500 mt-2">
            Enter your credentials to access your dashboard.
          </p>

          <form className="mt-10 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            {/* Email */}
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.15em] text-canvas-400 block mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-canvas-900/50 border border-canvas-800 px-4 py-3 text-canvas-100 text-sm placeholder:text-canvas-600 focus:outline-none focus:border-accent-500/50 transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.15em] text-canvas-400 block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-canvas-900/50 border border-canvas-800 px-4 py-3 text-canvas-100 text-sm placeholder:text-canvas-600 focus:outline-none focus:border-accent-500/50 transition-colors pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-canvas-600 hover:text-canvas-400 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Forgot */}
            <div className="flex justify-end">
              <span className="text-xs text-canvas-500 hover:text-accent-500 cursor-pointer transition-colors">
                Forgot password?
              </span>
            </div>

            {/* Submit */}
            <button type="submit" className="btn-primary w-full mt-2">
              Log In
            </button>
          </form>

          <p className="text-center text-sm text-canvas-500 mt-8">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-accent-500 hover:text-accent-400 transition-colors">
              Create one free
            </Link>
          </p>

          <Link
            href="/"
            className="block text-center text-xs text-canvas-600 hover:text-canvas-400 transition-colors mt-6"
          >
            &larr; Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
