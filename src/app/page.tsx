"use client";

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Mantra from "./components/Mantra";
import IntroSection from "./components/IntroSection";
import ExperienceSection from "./components/ExperienceSection";
import HackathonsSection from "./components/HackathonsSection";
import ServicesSection from "./components/ServicesSection";
import SelectedWorkSection from "./components/SelectedWorkSection";
import CredentialsSection from "./components/CredentialsSection";
import ContactFooterSection from "./components/ContactFooterSection";

export default function Home() {
  const [preloadDone, setPreloadDone] = useState(false);

  // Safety fallback: reveal navbar after 1.8s if preloader animation is interrupted
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloadDone(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen text-white relative selection:bg-white/20 selection:text-white">
      {/* Sticky Top Navbar: hidden until PORTFOLIO settles */}
      <Navbar visible={preloadDone} />

      {/* Hero & Preloader */}
      <HeroSection onPreloadComplete={() => setPreloadDone(true)} />

      {/* Main Content Sections (immediately mounted for instant scroll & zero secondary chunk waterfall) */}
      <div>
        <Mantra />
        <IntroSection />
        <ExperienceSection />
        <HackathonsSection />
        <ServicesSection />
        <SelectedWorkSection />
        <CredentialsSection />
        <ContactFooterSection />
      </div>
    </main>
  );
}
