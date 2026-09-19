import ContactCTA from "../components/home/ContactCTA";
import CurrentlyLearning from "../components/home/CurrentlyLearning";
import EngineeringFocus from "../components/home/EngineeringFocus";
import ExperiencePreview from "../components/home/ExperiencePreview";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import TechMarquee from "../components/home/TechMarquee";
import TechnicalNotes from "../components/home/TechnicalNotes";

function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <EngineeringFocus />
      <ExperiencePreview />
      <FeaturedProjects />
      <CurrentlyLearning />
      <TechnicalNotes />
      <ContactCTA />
    </main>
  );
}

export default Home;