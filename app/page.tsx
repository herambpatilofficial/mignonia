import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Domains } from "@/components/Domains";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Thesis } from "@/components/Thesis";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mignonia",
  url: "https://mignonia.com",
  email: "hello@mignonia.com",
  description:
    "Applied AI research and systems building label-efficient, edge-capable perception across healthcare and robotics.",
  foundingDate: "2026",
  knowsAbout: [
    "Representation learning",
    "Hardware-aware model architectures",
    "Point-of-care imaging",
    "Biosignals",
    "World models",
    "Sensor fusion",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Thesis />
        <Domains />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
