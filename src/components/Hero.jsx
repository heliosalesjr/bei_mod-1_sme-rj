"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Hero({
  title,
  subtitle,
  buttonText,
  buttonHref,
  imageSrc = "/ald_f_white.png"
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden py-12 md:py-16">

      {/* 🔥 Animated Background with Circulating Gradient - Blue/Green/Teal */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-teal-500 to-emerald-600">
        {/* Soft radial overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)] animate-pulse" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.4)_0%,transparent_60%)]" // Emerald shimmer
          style={{ animation: "float 8s ease-in-out infinite" }}
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(59,130,246,0.2)_0%,transparent_50%)]"
          style={{ animation: "float 10s ease-in-out infinite reverse" }}
        />
      </div>

      {/* ✳️ Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.08]">
        <div
          className="w-full h-full bg-[linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{ animation: "gridMove 20s linear infinite" }}
        />
      </div>

      {/* 🌟 Main Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">

          {/* Left Column */}
          <div
            className={`lg:col-span-3 space-y-6 transition-all duration-1000 ease-out
                text-center lg:text-left
                flex flex-col items-center lg:items-start
                ${isLoaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide text-white leading-tight"
            >
              <span className="drop-shadow-2xl uppercase block">
                {title}
              </span>
            </h1>

            {/* Decorative line */}
            <div className="flex items-center gap-3 py-2">
              <div className="h-1 w-16 bg-white/80 rounded-full" />
              <div className="h-1 w-10 bg-white/60 rounded-full" />
              <div className="h-1 w-6 bg-white/40 rounded-full" />
            </div>

            {subtitle && (
              <p
                className="text-xl sm:text-2xl font-light text-white/90 tracking-wide max-w-2xl"
              >
                {subtitle}
              </p>
            )}

            {buttonText && (
              <Button asChild size="lg" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm mt-4">
                <Link href={buttonHref || "/"}>
                  {buttonText}
                </Link>
              </Button>
            )}

          </div>

          {/* Right Column - Floating Image */}
          <div className={`lg:col-span-2 transition-all duration-1000 delay-200 ease-out hidden lg:block ${isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="relative aspect-square max-w-sm mx-auto">
              <div className="relative w-full h-full" style={{ animation: "float 6s ease-in-out infinite" }}>
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent" />


      {/* Local animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(2deg);
          }
        }

        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }
      `}</style>
    </section>
  );
}