import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Skills } from "@/components/skills/Skills";
import { Projects } from "@/components/projects/Projects";
import { CyberSection } from "@/components/cybersecurity/CyberSection";
import { Journey } from "@/components/journey/Journey";
import { GithubSection } from "@/components/github/GithubSection";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { siteConfig, socialLinks } from "@/config/site";
import { profile } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: siteConfig.brand,
  url: siteConfig.url,
  jobTitle: "Software Developer",
  description: siteConfig.description,
  sameAs: socialLinks.filter((s) => s.id !== "email").map((s) => s.href),
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.education[0].school },
  knowsAbout: ["Cybersecurity", "Ethical Hacking", "Python", "JavaScript", "React", "Three.js", "Machine Learning", "On-device AI"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CyberSection />
        <Journey />
        <GithubSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
