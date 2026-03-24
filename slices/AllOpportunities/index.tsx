"use client";

import { FC, useState, useMemo } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Link from "next/link";
import JobCard from "@/app/components/JobCard";
import SectionTitle from "@/app/components/SectionTitle";

type JobOpening = {
  id: string;
  uid: string;
  data: {
    title: string | null;
    date: string | null;
    technologies: { technology: string | null }[];
    description: unknown;
  };
};

type AllOpportunitiesProps = SliceComponentProps<Content.AllOpportunitiesSlice> & {
  context: {
    jobOpenings: JobOpening[];
  };
};

function getDescription(description: unknown): string {
  if (!Array.isArray(description)) return "";
  return description.map((block: { text?: string }) => block.text || "").join(" ");
}

const AllOpportunities: FC<AllOpportunitiesProps> = ({ slice, context }) => {
  const jobOpenings = context?.jobOpenings ?? [];
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();
    jobOpenings.forEach((job) => {
      job.data.technologies?.forEach((item) => {
        if (item.technology) techs.add(item.technology);
      });
    });
    return Array.from(techs).sort();
  }, [jobOpenings]);

  const filteredJobs = useMemo(() => {
    if (selectedTechs.length === 0) return jobOpenings;
    return jobOpenings.filter((job) =>
      selectedTechs.every((tech) =>
        job.data.technologies?.some((item) => item.technology === tech)
      )
    );
  }, [jobOpenings, selectedTechs]);

  const toggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full"
    >
      <SectionTitle
        title={slice.primary.title || "Offres d'emploi"}
        count={filteredJobs.length}
      />

      {allTechnologies.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className={`rounded border px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedTechs.includes(tech)
                  ? "border-blue bg-blue text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-blue hover:text-blue"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            uid={job.uid}
            title={job.data.title}
            date={job.data.date}
            technologies={job.data.technologies ?? []}
            description={getDescription(job.data.description)}
          />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p className="mt-8 text-center text-zinc-500">Aucune opportunité trouvée.</p>
      )}
    </section>
  );
};

export default AllOpportunities;
