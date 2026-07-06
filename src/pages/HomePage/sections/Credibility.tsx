import { motion } from "motion/react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CredibilitySection() {
  const affiliations = [
    "American Dental Association",
    "Florida Dental Association",
    "Invisalign Platinum Provider",
    "Top Dentist 2023",
    "Pinellas County Dental Association"
  ];

  return (
    <section data-webild-section="credibility" id="credibility" className="relative w-full py-12 bg-background">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="fade-blur">
          <p className="text-center text-sm font-medium text-accent mb-8 uppercase tracking-wider">
            Trusted by & Affiliated With
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {affiliations.map((affiliation, idx) => (
              <div key={idx} className="flex items-center justify-center">
                <span className="text-lg md:text-xl font-bold text-foreground/30 hover:text-foreground/60 transition-colors duration-300 text-center">
                  {affiliation}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}