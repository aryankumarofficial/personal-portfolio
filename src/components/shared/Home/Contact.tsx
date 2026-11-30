"use client";

import { contact } from "@/lib/data/profile";

import ContactForm from "./ContactForm";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { plans } from "@/lib/data/plans";

function PackageEnquiry() {
  const searchParams = useSearchParams();
  const plan = plans.find((item) => item.id === searchParams.get("package"));
  return <ContactForm key={plan?.id ?? "general"} packageName={plan?.name} />;
}

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-175 bg-primary/20 blur-[140px] rounded-full -z-10" />

      <div className="max-w-3xl mx-auto px-6">
        <div className="border rounded-2xl p-10 bg-muted/30 backdrop-blur text-center relative">
          {/* title */}
          <h2 className="text-3xl md:text-4xl font-bold">{contact.title}</h2>

          {/* description */}
          <p className="text-muted-foreground mt-4 leading-relaxed text-left">
            {contact.description}
          </p>

          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <Suspense fallback={<ContactForm />}>
              <PackageEnquiry />
            </Suspense>
          </div>

          {/* socials */}
          <div className="flex justify-center gap-6 mt-8 flex-wrap">
            {contact.socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.href}
                  aria-label={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition text-sm"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
