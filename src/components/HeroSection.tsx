"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight, Compass, Layers } from "lucide-react";
import { MagneticButton } from "@/components/MotionPrimitives";
import { SiteContent } from "@/types/catalog";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  content: SiteContent;
  totalPieces: number;
  onExploreClick: () => void;
  onDiscoverClick: () => void;
}

export function HeroSection({
  content,
  totalPieces,
  onExploreClick,
  onDiscoverClick,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const floatGroupRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothMY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const layerShiftX = useTransform(smoothMX, [-0.5, 0.5], [-18, 18]);
  const layerShiftY = useTransform(smoothMY, [-0.5, 0.5], [-14, 14]);
  const accentShiftX = useTransform(smoothMX, [-0.5, 0.5], [24, -24]);
  const accentShiftY = useTransform(smoothMY, [-0.5, 0.5], [18, -18]);

  useEffect(() => {
    if (prefersReduced || !floatGroupRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-orb-float", {
        y: -14,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.45,
      });
    }, floatGroupRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-screen w-full overflow-hidden bg-[#F6F1E8] editorial-grain pt-28 pb-16 sm:pt-32 lg:pt-28 flex flex-col justify-between"
    >
      {/* Soft Animated Color Field Blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 h-[460px] w-[460px] rounded-full bg-[#C8B8FF]/40 blur-3xl"
        />
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.1, 1], x: [0, 30, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-[#FF7849]/20 blur-3xl"
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[340px] w-[340px] rounded-full bg-[#D9F36A]/25 blur-3xl" />
      </div>

      <div ref={floatGroupRef} className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Typography Column */}
          <motion.div
            style={prefersReduced ? undefined : { y: heroTextY }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#20201E] px-4 py-1.5 text-[#F6F1E8] mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#D9F36A] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Digital Showroom · View-Only Edition
              </span>
            </motion.div>

            <h1 className="font-display text-[2.85rem] sm:text-6xl xl:text-[4.65rem] font-extrabold leading-[0.94] tracking-[-0.03em] text-[#20201E]">
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  Make Space
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  For{" "}
                  <span className="font-serif italic font-normal text-[#455BFF]">
                    Better
                  </span>
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  Living<span className="text-[#FF7849]">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#20201E]/75"
            >
              {content.heroSubheadline}
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onExploreClick}
                className="group inline-flex items-center gap-3 rounded-full bg-[#455BFF] px-7 py-4 text-sm sm:text-base font-semibold text-[#F6F1E8] shadow-[0_14px_34px_rgba(69,91,255,0.28)] hover:bg-[#20201E] transition-colors cursor-pointer"
              >
                {content.heroPrimaryCta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                onClick={onDiscoverClick}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#20201E]/25 bg-[#F6F1E8]/80 px-6 py-4 text-sm sm:text-base font-semibold text-[#20201E] hover:bg-[#D9F36A] hover:border-[#20201E] transition-colors cursor-pointer"
              >
                {content.heroSecondaryCta}
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
              </MagneticButton>
            </motion.div>

            {/* Quick Architectural Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 grid grid-cols-3 gap-6 border-t border-[#20201E]/12 pt-6 w-full max-w-lg"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#20201E]">
                  {totalPieces}+
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/60">
                  Curated Objects
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#455BFF]">
                  08
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/60">
                  Room Disciplines
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#FF7849]">
                  3D
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#20201E]/60">
                  Spatial Previews
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Layered Sculptural Composition */}
          <motion.div
            style={prefersReduced ? undefined : { y: heroImageY }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[430px] sm:min-h-[540px]"
          >
            {/* Organic Lavender Backplate */}
            <motion.div
              style={prefersReduced ? undefined : { x: accentShiftX, y: accentShiftY }}
              className="absolute right-2 sm:right-6 top-2 sm:top-4 h-[78%] w-[82%] rounded-[48px] bg-[#C8B8FF] rotate-2 border border-[#20201E]/10"
            />

            {/* Main Sculptural Sofa Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={prefersReduced ? undefined : { x: layerShiftX, y: layerShiftY }}
              data-cursor="EXPLORE"
              onClick={onExploreClick}
              className="relative z-10 w-[90%] sm:w-[86%] aspect-[4/4.3] rounded-t-[180px] rounded-b-[36px] overflow-hidden border-2 border-[#20201E] bg-[#ECE4D6] shadow-[0_28px_70px_rgba(32,32,30,0.16)] cursor-pointer group"
            >
              <Image
                src="/images/sofa-sunlit-cream.jpg"
                alt="Nuvola sculptural bouclé sofa in sunlit architectural showroom"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#20201E]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F6F1E8]">
                <div>
                  <span className="inline-block rounded-full bg-[#D9F36A] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#20201E] mb-2">
                    Piece 01 · Hero Study
                  </span>
                  <p className="font-display text-xl sm:text-2xl font-bold">
                    Nuvola Curved Island
                  </p>
                  <p className="font-mono text-xs text-[#F6F1E8]/80">
                    Belgian Bouclé · W 268 cm
                  </p>
                </div>
                <span className="h-10 w-10 rounded-full bg-[#F6F1E8] text-[#20201E] flex items-center justify-center group-hover:bg-[#455BFF] group-hover:text-[#F6F1E8] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>

            {/* Floating Tangerine Lighting Vignette */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="hero-orb-float absolute -left-1 sm:-left-4 bottom-10 z-20 w-36 sm:w-44 rounded-3xl overflow-hidden border-2 border-[#20201E] bg-[#FF7849] p-2 shadow-xl"
            >
              <div className="relative h-28 sm:h-32 w-full rounded-2xl overflow-hidden">
                <Image
                  src="/images/lamp-sculptural-floor.jpg"
                  alt="Lumina sculptural floor lamp"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between text-[#20201E]">
                <span className="font-mono text-[10px] font-bold uppercase">
                  Lumina 06
                </span>
                <Layers className="w-3.5 h-3.5" />
              </div>
            </motion.div>

            {/* Floating Lime Material Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="hero-orb-float absolute -right-1 sm:right-0 top-12 z-20 rounded-full bg-[#D9F36A] border-2 border-[#20201E] px-4 py-3 shadow-lg flex items-center gap-2.5"
            >
              <Compass className="w-4 h-4 text-[#20201E]" />
              <div className="leading-tight">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#20201E]">
                  4 Colorways
                </p>
                <p className="text-[11px] font-medium text-[#20201E]/80">
                  Interactive 3D View
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Chromatic Marquee Ribbon */}
      <div className="relative z-10 mt-12 border-y border-[#20201E]/15 bg-[#20201E] text-[#F6F1E8] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 pr-8">
              <span className="font-display text-sm uppercase tracking-[0.2em] text-[#D9F36A]">
                Sculptural Sofas
              </span>
              <span className="text-[#FF7849]">✦</span>
              <span className="font-serif italic text-base">
                Architectural Dining Tables
              </span>
              <span className="text-[#455BFF]">✦</span>
              <span className="font-display text-sm uppercase tracking-[0.2em]">
                Tactile Natural Woods
              </span>
              <span className="text-[#C8B8FF]">✦</span>
              <span className="font-serif italic text-base text-[#B9C8AE]">
                View-Only Curated Showroom
              </span>
              <span className="text-[#D9F36A]">✦</span>
              <span className="font-display text-sm uppercase tracking-[0.2em]">
                Interactive 3D Silhouettes
              </span>
              <span className="text-[#FF7849]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
