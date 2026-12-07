"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { MagneticButton, SplitTextReveal } from "@/components/MotionPrimitives";
import { Product, SiteContent } from "@/types/catalog";

interface ContactSectionProps {
  content: SiteContent;
  prefilledProduct: Product | null;
  onClearPrefill: () => void;
}

function InquiryForm({
  prefilledProduct,
  onClearPrefill,
}: {
  prefilledProduct: Product | null;
  onClearPrefill: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(() =>
    prefilledProduct ? `Specification Inquiry: ${prefilledProduct.name}` : ""
  );
  const [message, setMessage] = useState(() =>
    prefilledProduct
      ? `Hello Studio Team,\n\nI would like to request material samples, finish details, or architectural specifications for "${prefilledProduct.name}" (${prefilledProduct.dimensions}).`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (subject.trim().length < 3) {
      setErrorMsg("Please add a brief inquiry subject.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please write a message of at least 10 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          productSlug: prefilledProduct?.slug,
          productName: prefilledProduct?.name,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Unable to send inquiry right now.");
      } else {
        setSubmitted(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        onClearPrefill();
      }
    } catch {
      setErrorMsg("Network error while submitting your inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="rounded-[34px] bg-[#F6F1E8] text-[#20201E] border-2 border-[#20201E] p-6 sm:p-9 shadow-2xl space-y-5"
    >
      {prefilledProduct && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#D9F36A] border border-[#20201E]/20 px-4 py-2.5 text-xs">
          <span>
            Inquiring about: <strong>{prefilledProduct.name}</strong>
          </span>
          <button
            type="button"
            onClick={onClearPrefill}
            className="font-mono underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[#B9C8AE] border border-[#20201E]/20 p-4 text-sm text-[#20201E]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Inquiry received by the studio.</p>
            <p className="text-xs opacity-85 mt-0.5">
              Your message has been logged in our catalog inquiry queue for review.
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl bg-[#FF7849]/20 border border-[#FF7849] px-4 py-3 text-sm font-medium text-[#20201E]"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-2xl bg-[#ECE4D6]/70 border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF] focus:bg-white transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@studio.com"
            className="w-full rounded-2xl bg-[#ECE4D6]/70 border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF] focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Material swatches / Trade specifications / Showroom visit"
          className="w-full rounded-2xl bg-[#ECE4D6]/70 border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF] focus:bg-white transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#20201E]/65 mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project, space dimensions, or finishes you'd like to explore..."
          className="w-full rounded-2xl bg-[#ECE4D6]/70 border border-[#20201E]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#455BFF] focus:bg-white transition-colors resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="font-mono text-[11px] text-[#20201E]/60">
          Direct catalog inquiry · Zero obligation
        </span>
        <MagneticButton
          type="submit"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#20201E] px-7 py-3.5 text-sm font-semibold text-[#F6F1E8] hover:bg-[#455BFF] transition-colors cursor-pointer disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Sending Inquiry..." : "Send Inquiry"}
        </MagneticButton>
      </div>
    </motion.form>
  );
}

export function ContactSection({
  content,
  prefilledProduct,
  onClearPrefill,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#455BFF] text-[#F6F1E8] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D9F36A]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FF7849]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D9F36A] text-[#20201E] px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Catalog & Trade Inquiries
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[0.98]">
                <SplitTextReveal text="Start A Space" />{" "}
                <span className="font-serif italic font-normal text-[#D9F36A]">
                  Conversation
                </span>
              </h2>
              <p className="mt-4 text-base text-[#F6F1E8]/85 leading-relaxed">
                This showroom is strictly view-only with no online checkout. Reach out
                for material swatches, custom dimensions, architectural CAD sheets, or
                showroom appointments.
              </p>
            </div>

            <div className="space-y-4 rounded-[28px] bg-[#20201E]/25 border border-[#F6F1E8]/20 p-6 backdrop-blur-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D9F36A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E8]/65">
                    Studio Email
                  </p>
                  <a
                    href={`mailto:${content.contactEmail}`}
                    className="font-medium hover:text-[#D9F36A] transition-colors"
                  >
                    {content.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#FF7849] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E8]/65">
                    Telephone
                  </p>
                  <a
                    href={`tel:${content.contactPhone.replace(/[^+\d]/g, "")}`}
                    className="font-medium hover:text-[#D9F36A] transition-colors"
                  >
                    {content.contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C8B8FF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E8]/65">
                    Showroom Location
                  </p>
                  <p className="text-sm text-[#F6F1E8]/90">
                    {content.showroomAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B9C8AE] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E8]/65">
                    Visiting Hours
                  </p>
                  <p className="text-sm text-[#F6F1E8]/90">
                    {content.showroomHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={content.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#F6F1E8]/30 px-4 py-2 font-mono text-xs uppercase tracking-wider hover:bg-[#F6F1E8] hover:text-[#20201E] transition-colors"
              >
                Instagram
              </a>
              <a
                href={content.pinterestUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#F6F1E8]/30 px-4 py-2 font-mono text-xs uppercase tracking-wider hover:bg-[#F6F1E8] hover:text-[#20201E] transition-colors"
              >
                Pinterest
              </a>
              <a
                href={content.behanceUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#F6F1E8]/30 px-4 py-2 font-mono text-xs uppercase tracking-wider hover:bg-[#F6F1E8] hover:text-[#20201E] transition-colors"
              >
                Behance
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              key={prefilledProduct?.id ?? "default"}
              prefilledProduct={prefilledProduct}
              onClearPrefill={onClearPrefill}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
