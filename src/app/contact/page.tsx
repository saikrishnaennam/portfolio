import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";
import { profileData } from "@/data/profile";
import { Mail, Phone, MapPin, Clock, ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Contact & Connect | Ennam Saikrishna - Backend Developer",
  description: "Connect with Ennam Saikrishna regarding backend engineering roles, system architecture consulting, or technical collaborations.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <Container>
        <SectionHeading
          tag="// 06. DIRECT CHANNELS & OPPORTUNITIES"
          title="LET'S BUILD SOMETHING THAT MATTERS."
          description="Have an interesting backend engineering challenge, enterprise product opportunity, or architectural inquiry? Send a message directly or connect across verified channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <Card variant="surface" showCornerTicks cornerLabel="SECURE_TRANSMISSION">
              <div className="mb-6 pb-4 border-b border-white/[0.08]">
                <h3 className="font-mono text-sm font-bold text-[#F8FAFC] uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                  <span>TRANSMIT INQUIRY</span>
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Validated server-side with rate limiting protection.
                </p>
              </div>

              <ContactForm />
            </Card>
          </div>

          {/* Contact Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="surface" cornerLabel="CHANNELS_DIRECT">
              <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider block mb-4">
                // VERIFIED DIRECT CHANNELS
              </span>

              <div className="space-y-4 font-mono text-xs">
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="flex items-start gap-3 p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#22D3EE] transition-all group"
                >
                  <Mail className="w-4 h-4 text-[#22D3EE] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#94A3B8] block uppercase">Direct Email</span>
                    <span className="text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                      {profileData.socials.email}
                    </span>
                  </div>
                </a>

                {profileData.socials.phone && (
                  <a
                    href={`tel:${profileData.socials.phone}`}
                    className="flex items-start gap-3 p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#22D3EE] transition-all group"
                  >
                    <Phone className="w-4 h-4 text-[#22D3EE] mt-0.5" />
                    <div>
                      <span className="text-[10px] text-[#94A3B8] block uppercase">Phone / WhatsApp</span>
                      <span className="text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                        {profileData.socials.phone}
                      </span>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-3 p-3.5 rounded-xl liquid-glass border border-white/10">
                  <MapPin className="w-4 h-4 text-[#22D3EE] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#94A3B8] block uppercase">Current Base</span>
                    <span className="text-[#F8FAFC]">{profileData.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl liquid-glass border border-white/10">
                  <Clock className="w-4 h-4 text-[#22D3EE] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#94A3B8] block uppercase">Current Availability</span>
                    <span className="text-[#22D3EE] font-bold">Open to relevant roles & relocation</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="elevated" cornerLabel="NETWORKS">
              <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider block mb-4">
                // PROFESSIONAL PROFILES
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#22D3EE] transition-all group"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F8FAFC]">
                    <GithubIcon className="w-4 h-4 text-[#22D3EE]" />
                    <span>GitHub</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#22D3EE] transition-transform" />
                </a>

                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl liquid-glass border border-white/10 hover:border-[#22D3EE] transition-all group"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F8FAFC]">
                    <LinkedinIcon className="w-4 h-4 text-[#22D3EE]" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#22D3EE] transition-transform" />
                </a>
              </div>

              {profileData.socials.resume && (
                <a
                  href={profileData.socials.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-between p-3.5 rounded-xl astra-btn-primary border border-white/20 transition-all group"
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-wider uppercase text-white">
                    <FileText className="w-4 h-4" />
                    <span>View / Download Resume</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
