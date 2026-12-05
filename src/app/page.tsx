"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

const Mantra = dynamic(() => import("./components/Mantra"));
const IntroSection = dynamic(() => import("./components/IntroSection"));
const ExperienceSection = dynamic(() => import("./components/ExperienceSection"));
const HackathonsSection = dynamic(() => import("./components/HackathonsSection"));
const ServicesSection = dynamic(() => import("./components/ServicesSection"));
const SelectedWorkSection = dynamic(() => import("./components/SelectedWorkSection"));
const CredentialsSection = dynamic(() => import("./components/CredentialsSection"));
const ContactFooterSection = dynamic(() => import("./components/ContactFooterSection"));

export default function Home() {
  const [preloadDone, setPreloadDone] = useState(false);

  // Safety fallback: reveal full page after 3.2s if preloader animation is interrupted
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloadDone(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen text-white relative selection:bg-white/20 selection:text-white">
      {/* Sticky Top Navbar: hidden until image loads and PORTFOLIO moves down */}
      <Navbar visible={preloadDone} />

      {/* Hero & Preloader */}
      <HeroSection onPreloadComplete={() => setPreloadDone(true)} />

      {/* Main Content Sections */}
      {preloadDone && (
        <div className="animate-fade-in-up">
          <Mantra />
          <IntroSection />
          <ExperienceSection />
          <HackathonsSection />
          <ServicesSection />
          <SelectedWorkSection />
          <CredentialsSection />
          <ContactFooterSection />
        </div>
      )}
    </main>
  );
}
