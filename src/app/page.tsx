import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import HomeCtaBanner from "@/components/HomeCtaBanner";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <Testimonials />
      <HomeCtaBanner />
    </main>
  );
}
