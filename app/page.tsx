import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  loadSkills,
  loadProjects,
  loadExperience,
  loadContactInfo,
  loadAboutContent,
  loadEducationContent,
} from "@/lib/data-loader";

export default async function Home() {
  const skills = loadSkills();
  const projects = loadProjects();
  const experience = loadExperience();
  const contactInfo = loadContactInfo();
  const aboutContent = await loadAboutContent();
  const educationContent = await loadEducationContent();

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      <Hero contactInfo={contactInfo} />
      <About content={aboutContent} />
      <Education content={educationContent} />
      <Experience experiences={experience} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact contactInfo={contactInfo} />
      <Footer contactInfo={contactInfo} />
    </main>
  );
}
