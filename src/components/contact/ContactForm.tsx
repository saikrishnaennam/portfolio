"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your name");
      return;
    }
    if (!formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address");
      return;
    }
    if (!formData.subject.trim()) {
      setErrorMessage("Please enter a subject");
      return;
    }
    if (formData.message.length < 10) {
      setErrorMessage("Message must be at least 10 characters long");
      return;
    }
    if (!formData.consent) {
      setErrorMessage("Please confirm your consent before sending");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.status === 404 || res.status === 405) {
        const mailtoSubject = encodeURIComponent(`[Portfolio] ${formData.subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${formData.fullName}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        window.location.href = `mailto:saikrishnaennam@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        setStatus("success");
        setFormData({
          fullName: "",
          email: "",
          subject: "",
          message: "",
          consent: false,
        });
        return;
      }

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Submission failed. Please email directly.");
      }

      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
        consent: false,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setStatus("error");
      setErrorMessage(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "success" && (
        <div className="p-4 rounded-xl liquid-glass border border-[#22D3EE]/60 bg-[#22D3EE]/10 text-[#22D3EE] flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="font-mono text-xs">
            <span className="font-bold block mb-0.5">TRANSMISSION CONFIRMED</span>
            <span>Your message was received and delivered. I will respond to your inquiry shortly!</span>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="p-4 rounded-xl liquid-glass border border-red-500/60 bg-red-500/10 text-red-400 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="font-mono text-xs">
            <span className="font-bold block mb-0.5">DISPATCH FAILED</span>
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-mono text-xs text-[#94A3B8] mb-1.5 uppercase tracking-wider">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. John Doe"
            disabled={status === "submitting"}
            className="w-full liquid-glass-inset rounded-xl px-4 py-3 font-mono text-xs text-[#F8FAFC] outline-none transition-all"
          />
        </div>

        <div>
          <label className="block font-mono text-xs text-[#94A3B8] mb-1.5 uppercase tracking-wider">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="e.g. john@company.com"
            disabled={status === "submitting"}
            className="w-full liquid-glass-inset rounded-xl px-4 py-3 font-mono text-xs text-[#F8FAFC] outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-[#94A3B8] mb-1.5 uppercase tracking-wider">
          Subject *
        </label>
        <input
          type="text"
          required
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="e.g. Backend Engineering Role / Architectural Inquiry"
          disabled={status === "submitting"}
          className="w-full liquid-glass-inset rounded-xl px-4 py-3 font-mono text-xs text-[#F8FAFC] outline-none transition-all"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-[#94A3B8] mb-1.5 uppercase tracking-wider">
          Detailed Message *
        </label>
        <textarea
          rows={5}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Describe your engineering requirements, project scope, or opportunity..."
          disabled={status === "submitting"}
          className="w-full liquid-glass-inset rounded-xl p-4 font-mono text-xs text-[#F8FAFC] outline-none transition-all resize-none leading-relaxed"
        />
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          type="checkbox"
          id="consent"
          checked={formData.consent}
          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
          disabled={status === "submitting"}
          className="rounded-xs accent-[#22D3EE]"
        />
        <label htmlFor="consent" className="font-mono text-xs text-[#94A3B8] cursor-pointer select-none">
          I consent to having this form submit my details for professional correspondence.
        </label>
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        variant="primary"
        className="w-full sm:w-auto"
        icon={status === "submitting" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
      >
        {status === "submitting" ? "Transmitting..." : "Send Secure Message →"}
      </Button>
    </form>
  );
}
