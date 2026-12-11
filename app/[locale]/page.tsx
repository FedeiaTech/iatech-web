"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import { SENTINEL_ENABLED } from "@/lib/contact";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Lab from "@/components/sections/Lab";
import Contact from "@/components/sections/Contact";
import SecuritySection from "@/components/sections/SecuritySection";

const SentinelChat = dynamic(() => import("@/components/agent/SentinelChat"), {
  ssr: false,
});

const ParticleField = dynamic(
  () => import("@/components/sections/ParticleField"),
  { ssr: false, loading: () => null }
);

export default function HomePage() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | undefined>();

  // Decorative background: load it once the content is already on screen.
  useEffect(() => {
    const timer = setTimeout(() => setShowParticles(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function openAgent(skill?: string) {
    if (!SENTINEL_ENABLED) {
      document.getElementById("contact")?.scrollIntoView();
      return;
    }
    setActiveSkill(skill);
    setAgentOpen(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Fixed global background — flying particle clusters stay put while scrolling */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {showParticles && <ParticleField />}
      </div>
      <div className="fixed inset-0 -z-10 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(0,245,212,0.04),transparent)]" />

      <Navbar onOpenAgent={openAgent} />
      <main id="main-content">
        <Hero onOpenAgent={() => openAgent()} />
        <Services onOpenAgent={openAgent} />
        <SecuritySection />
        <Lab />
        <Contact />
      </main>
      <Footer />
      {SENTINEL_ENABLED && (
        <SentinelChat
          open={agentOpen}
          onClose={() => setAgentOpen(false)}
          initialSkill={activeSkill}
        />
      )}
    </MotionConfig>
  );
}
