"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SplitTextReveal } from "@/components/MotionPrimitives";
import { SiteContent } from "@/types/catalog";

interface StoryAndMaterialsProps {
  content: SiteContent;
}

const MATERIALS = [
  {
    id: "wood",
    name: "Wood",
    subtitle: "European White Oak, Smoked Ash & American Walnut",
    description:
      "Selected for continuous grain character and tactile warmth, finished with low-sheen plant oils that preserve open pores and age gracefully.",
    image: "/images/table-dining-oak.jpg",
    accent: "#FF7849",
    originTag: "Timber Study 01",
  },
  {
    id: "metal",
    name: "Metal",
    subtitle: "Spun Aluminum, Brushed Steel & Powder-Coated Alloys",
    description:
      "Precision-formed structural bases, slender desk trays, and lighting columns finished in matte mineral powder coats or soft satin brushing.",
    image: "/images/lamp-sculptural-floor.jpg",
    accent: "#455BFF",
    originTag: "Metalwork Study 02",
  },
  {
    id: "fabric",
    name: "Fabric",
    subtitle: "Heavyweight Wool Bouclé & Washed European Linen",
    description:
      "Looped bouclé and stonewashed linen textiles chosen for sculptural drape, rich tactile depth, and inviting everyday comfort.",
    image: "/images/sofa-boucle-neutral.jpg",
    accent: "#C8B8FF",
    originTag: "Textile Study 03",
  },
  {
    id: "leather",
    name: "Leather",
    subtitle: "Full-Grain Aniline & Saddle-Stitched Accents",
    description:
      "Supple, breathable hides with natural grain variations that soften and develop warm patina through years of lived-in use.",
    image: "/images/material-leather-bedroom.jpg",
    accent: "#D9F36A",
    originTag: "Hide Study 04",
  },
  {
    id: "natural",
    name: "Natural Textures",
    subtitle: "Honed Travertine, Stoneware & Woven Paper Cord",
    description:
      "Mineral porosity, hand-thrown stoneware, and woven paper cord bring organic contrast alongside sleek contemporary silhouettes.",
    image: "/images/material-marble-wood.jpg",
    accent: "#B9C8AE",
    originTag: "Mineral Study 05",
  },
];

export function StoryAndMaterials({ content }: StoryAndMaterialsProps) {
  const [activeMaterialId, setActiveMaterialId] = useState("wood");
  const activeMaterial =
    MATERIALS.find((m) => m.id === activeMaterialId) ?? MATERIALS[0];

  return (
    <>
      {/* Design Philosophy & Brand Story */}
      <section
        id="story"
        className="py-20 sm:py-28 bg-[#F6F1E8] editorial-grain overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C8B8FF] border border-[#20201E] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#20201E]">
                <Sparkles className="w-3.5 h-3.5" />
                {content.storyEyebrow}
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98] text-[#20201E]">
                <SplitTextReveal text={content.storyHeadline} />
              </h2>

              <p className="font-serif italic text-xl sm:text-2xl text-[#455BFF] leading-snug">
                {content.storyLead}
              </p>

              <p className="text-base leading-relaxed text-[#20201E]/80 max-w-xl">
                {content.storyBody}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 max-w-md">
                <div className="rounded-3xl bg-[#ECE4D6] border border-[#20201E]/12 p-5">
                  <p className="font-display text-2xl font-bold text-[#20201E]">
                    Tactile
                  </p>
                  <p className="text-xs text-[#20201E]/70 mt-1">
                    Curated around touch, posture, and warm natural light.
                  </p>
                </div>
                <div className="rounded-3xl bg-[#D9F36A] border border-[#20201E]/15 p-5">
                  <p className="font-display text-2xl font-bold text-[#20201E]">
                    Expressive
                  </p>
                  <p className="text-xs text-[#20201E]/80 mt-1">
                    Playful color accents balanced by calm architectural form.
                  </p>
                </div>
              </div>
            </div>

            {/* Asymmetric Dual-Frame Photography */}
            <div className="lg:col-span-6 relative min-h-[430px] sm:min-h-[520px]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7 }}
                className="relative w-[84%] ml-auto h-[340px] sm:h-[420px] rounded-[36px] overflow-hidden border-2 border-[#20201E] shadow-xl"
              >
                <Image
                  src="/images/sofa-living-editorial.jpg"
                  alt="Editorial living room showcasing sculptural seating and natural light"
                  fill
                  sizes="(max-width: 1024px) 88vw, 42vw"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -24, y: 24 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="absolute left-0 bottom-0 w-[56%] h-[210px] sm:h-[250px] rounded-t-[110px] rounded-b-[28px] overflow-hidden border-2 border-[#20201E] bg-[#FF7849] p-2 shadow-2xl"
              >
                <div className="relative h-full w-full rounded-t-[100px] rounded-b-[20px] overflow-hidden">
                  <Image
                    src="/images/chair-midcentury-sunlit.jpg"
                    alt="Sculptural wooden chair bathed in studio sunlight"
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Craftsmanship Interactive Section */}
      <section className="py-20 sm:py-28 bg-[#20201E] text-[#F6F1E8] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D9F36A] mb-3">
                Surface & Substance
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                Materials &{" "}
                <span className="font-serif italic font-normal text-[#FF7849]">
                  Craftsmanship
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#F6F1E8]/70">
              Select a material family to inspect surface grain, mineral character,
              and textile weave across the collection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Material Selector Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {MATERIALS.map((mat) => {
                const isActive = mat.id === activeMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`w-full text-left rounded-[24px] p-5 border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#F6F1E8] text-[#20201E] border-[#F6F1E8]"
                        : "bg-[#F6F1E8]/5 text-[#F6F1E8] border-[#F6F1E8]/15 hover:bg-[#F6F1E8]/12"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-xl sm:text-2xl font-bold">
                        {mat.name}
                      </span>
                      <span
                        style={{ backgroundColor: mat.accent }}
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                      />
                    </div>
                    <p
                      className={`text-xs mt-1 font-mono ${
                        isActive ? "text-[#20201E]/70" : "text-[#F6F1E8]/60"
                      }`}
                    >
                      {mat.subtitle}
                    </p>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm mt-3 leading-relaxed text-[#20201E]/85"
                      >
                        {mat.description}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Macro Texture Reveal Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMaterial.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-[380px] sm:h-[490px] w-full rounded-[36px] overflow-hidden border border-[#F6F1E8]/20"
                >
                  <Image
                    src={activeMaterial.image}
                    alt={`${activeMaterial.name} texture macro`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 55vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20201E]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span
                        style={{ backgroundColor: activeMaterial.accent }}
                        className="inline-block rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#20201E] mb-2"
                      >
                        {activeMaterial.originTag}
                      </span>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#F6F1E8]">
                        {activeMaterial.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
