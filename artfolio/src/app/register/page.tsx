"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Palette, Building2, Check } from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"artist" | "gallery" | null>(null);

  return (
    <div className="min-h-screen flex">
      {/* Left — Decorative Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-canvas-900/30 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-accent-500/[0.04] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-accent-500/[0.03] rounded-full blur-3xl" />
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
            Start your
            <br />
            <span className="text-accent-400">art journey.</span>
          </p>
          <p className="text-canvas-500 mt-4 max-w-sm mx-auto">
            Create your account and set up your professional art presence in minutes.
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

          <h1 className="font-display text-3xl text-canvas-50">Create Account</h1>
          <p className="text-canvas-500 mt-2">
            Join Artfolio — it&apos;s free to get started.
          </p>

          <form className="mt-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            {/* Role Selector */}
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.15em] text-canvas-400 block mb-3">
                I am a...
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("artist")}
                  className={`relative flex flex-col items-center gap-2 p-4 border transition-all duration-300 ${
                    role === "artist"
                      ? "border-accent-500 bg-accent-500/5"
                      : "border-canvas-800 bg-canvas-900/30 hover:border-canvas-600"
                  }`}
                >
                  {role === "artist" && (
                    <div className="absolute top-2 right-2">
                      <Check size={14} className="text-accent-500" />
                    </div>
                  )}
                  <Palette
                    size={22}
                    className={role === "artist" ? "text-accent-500" : "text-canvas-500"}
                  />
                  <span
                    className={`text-sm font-medium ${
                      role === "artist" ? "text-accent-400" : "text-canvas-400"
                    }`}
                  >
                    Artist
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("gallery")}
                  className={`relative flex flex-col items-center gap-2 p-4 border transition-all duration-300 ${
                    role === "gallery"
                      ? "border-accent-500 bg-accent-500/5"
                      : "border-canvas-800 bg-canvas-900/30 hover:border-canvas-600"
                  }`}
                >
                  {role === "gallery" && (
                    <div className="absolute top-2 right-2">
                      <Check size={14} className="text-accent-500" />
                    </div>
                  )}
                  <Building2
                    size={22}
                    className={role === "gallery" ? "text-accent-500" : "text-canvas-500"}
                  />
                  <span
                    className={`text-sm font-medium ${
                      role === "gallery" ? "text-accent-400" : "text-canvas-400"
                    }`}
                  >
                    Gallery
                  </span>
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.15em] text-canvas-400 block mb-2">
                {role === "gallery" ? "Gallery Name" : "Full Name"}
              </label>
              <input
                type="text"
                placeholder={role === "gallery" ? "Your gallery name" : "Your full name"}
                className="w-full bg-canvas-900/50 border border-canvas-800 px-4 py-3 text-canvas-100 text-sm placeholder:text-canvas-600 focus:outline-none focus:border-accent-500/50 transition-colors"
              />
            </div>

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
                  placeholder="Minimum 8 characters"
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

            {/* Submit */}
            <button type="submit" className="btn-primary w-full mt-2">
              Create Account
            </button>

            <p className="text-[11px] text-canvas-600 text-center leading-relaxed">
              By creating an account, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>

          <p className="text-center text-sm text-canvas-500 mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-accent-500 hover:text-accent-400 transition-colors">
              Log in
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
