import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";
import { profileData } from "@/data/profile";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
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
              <div className="mb-6 pb-4 border-b border-[#252B26]">
                <h3 className="font-mono text-sm font-bold text-[#F4F5F1] uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C4FF4D]" />
                  <span>TRANSMIT INQUIRY</span>
                </h3>
                <p className="text-xs text-[#929991] mt-1">
                  Validated server-side with rate limiting protection.
                </p>
              </div>

              <ContactForm />
            </Card>
          </div>

          {/* Contact Details & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="surface" cornerLabel="CHANNELS_DIRECT">
              <span className="font-mono text-xs text-[#C4FF4D] uppercase tracking-wider block mb-4">
                // VERIFIED DIRECT CHANNELS
              </span>

              <div className="space-y-4 font-mono text-xs">
                <a
                  href={`mailto:${profileData.socials.email}`}
                  className="flex items-start gap-3 p-3 rounded-xs bg-[#171D18] border border-[#252B26] hover:border-[#C4FF4D] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#C4FF4D] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#929991] block uppercase">Direct Email</span>
                    <span className="text-[#F4F5F1] group-hover:text-[#C4FF4D] transition-colors">
                      {profileData.socials.email}
                    </span>
                  </div>
                </a>

                {profileData.socials.phone && (
                  <a
                    href={`tel:${profileData.socials.phone}`}
                    className="flex items-start gap-3 p-3 rounded-xs bg-[#171D18] border border-[#252B26] hover:border-[#C4FF4D] transition-colors group"
                  >
                    <Phone className="w-4 h-4 text-[#C4FF4D] mt-0.5" />
                    <div>
                      <span className="text-[10px] text-[#929991] block uppercase">Phone / WhatsApp</span>
                      <span className="text-[#F4F5F1] group-hover:text-[#C4FF4D] transition-colors">
                        {profileData.socials.phone}
                      </span>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-3 p-3 rounded-xs bg-[#171D18] border border-[#252B26]">
                  <MapPin className="w-4 h-4 text-[#C4FF4D] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#929991] block uppercase">Current Base</span>
                    <span className="text-[#F4F5F1]">{profileData.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xs bg-[#171D18] border border-[#252B26]">
                  <Clock className="w-4 h-4 text-[#C4FF4D] mt-0.5" />
                  <div>
                    <span className="text-[10px] text-[#929991] block uppercase">Current Availability</span>
                    <span className="text-[#C4FF4D] font-bold">Open to relevant roles & relocation</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="elevated" cornerLabel="NETWORKS">
              <span className="font-mono text-xs text-[#C4FF4D] uppercase tracking-wider block mb-4">
                // PROFESSIONAL PROFILES
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xs bg-[#101411] border border-[#252B26] hover:border-[#C4FF4D] transition-colors group"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F4F5F1]">
                    <GithubIcon className="w-4 h-4 text-[#C4FF4D]" />
                    <span>GitHub</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#929991] group-hover:text-[#C4FF4D] transition-transform" />
                </a>

                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xs bg-[#101411] border border-[#252B26] hover:border-[#C4FF4D] transition-colors group"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-[#F4F5F1]">
                    <LinkedinIcon className="w-4 h-4 text-[#C4FF4D]" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#929991] group-hover:text-[#C4FF4D] transition-transform" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
