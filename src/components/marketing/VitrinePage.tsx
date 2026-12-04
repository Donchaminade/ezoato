import type { ReactNode } from "react";
import { InstallAppPrompt } from "@/components/pwa/InstallAppPrompt";
import { HowItWorks } from "@/components/vitrine/HowItWorks";
import { ContactCta, Faq, Features, Hero, Pricing, Profiles, Recognition } from "@/components/vitrine/Sections";
import { VitrineFooter } from "@/components/vitrine/VitrineFooter";
import { VitrineHeader } from "@/components/vitrine/VitrineHeader";

export function VitrinePage(): ReactNode {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Aller au contenu
      </a>
      <VitrineHeader />
      <main id="contenu" className="flex-1">
        <Hero />
        <HowItWorks />
        <Profiles />
        <Features />
        <Recognition />
        <Pricing />
        <Faq />
        <ContactCta />
      </main>
      <VitrineFooter />
      <InstallAppPrompt />
    </div>
  );
}
