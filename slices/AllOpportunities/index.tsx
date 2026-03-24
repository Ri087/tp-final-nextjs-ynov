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

const JOBS_PER_PAGE = 6;

const AllOpportunities: FC<AllOpportunitiesProps> = ({ slice, context }) => {
  const jobOpenings = context?.jobOpenings ?? [];
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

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

  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE
  );

  const toggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
    setCurrentPage(1);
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
              className={`border px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedTechs.includes(tech)
                  ? "border-blue bg-blue text-white"
                  : "border-blue bg-white text-blue hover:bg-blue hover:text-white"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedJobs.map((job) => (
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

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Précédent
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                currentPage === page
                  ? "bg-blue text-white"
                  : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Suivant
          </button>
        </div>
      )}
    </section>
  );
};

export default AllOpportunities;
