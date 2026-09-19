import Azure from "../../assets/technologies/Azure.webp";
import Aws from "../../assets/technologies/Aws.webp";
import devops from "../../assets/technologies/devops.png";
import docker from "../../assets/technologies/docker.webp";
import java from "../../assets/technologies/java.png";
import k8s from "../../assets/technologies/k8s.png";
import mule from "../../assets/technologies/mule.webp";
import salesforce from "../../assets/technologies/salesforce.webp";
import springboot from "../../assets/technologies/springboot.png";

const technologies = [
  { name: "MuleSoft", image: mule },
  { name: "Salesforce", image: salesforce },
  { name: "Java", image: java, imageClass: "scale-[1.35]" },
  { name: "Spring Boot", image: springboot },
  { name: "Azure", image: Azure },
  { name: "AWS", image: Aws },
  { name: "REST APIs", icon: "rest" },
  { name: "DataWeave", icon: "dataweave" },
  { name: "DevOps", image: devops },
  { name: "Docker", image: docker },
  { name: "Kubernetes", image: k8s, imageClass: "scale-[1.2]" },
];

function TechIcon({ technology }) {
  const { name, image, icon, imageClass = "" } = technology;

  return (
    <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-soft)] p-1.5">
      {image ? (
        <img className={`h-full w-full object-contain ${imageClass}`} src={image} alt={`${name} logo`} />
      ) : (
        icon === "rest"
          ? <Database size={16} className="text-[var(--accent)]" aria-hidden="true" />
          : <GitBranch size={16} className="text-[var(--accent)]" aria-hidden="true" />
      )}
    </span>
  );
}

function TechMarquee() {
  const items = [...technologies, ...technologies];
  return (
    <section className="overflow-hidden border-y border-[var(--border)] py-8" aria-label="Platforms and technologies">
      <div className="mx-auto max-w-7xl px-6 text-center sm:px-8 lg:px-12">
        <h2 className="text-lg text-[var(--heading)]">Platforms & technologies I work with</h2>
      </div>
      <div className="marquee-track mt-7 flex w-max gap-8 px-6">
        {items.map((technology, index) => (
          <div key={`${technology.name}-${index}`} className="tech-item flex items-center gap-3 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
            <TechIcon technology={technology} />
            <span className="text-sm text-[var(--body)]">{technology.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechMarquee;
import { Database, GitBranch } from "lucide-react";