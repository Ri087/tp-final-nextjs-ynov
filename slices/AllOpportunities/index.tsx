"use client";

import { FC, useState, useMemo } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Link from "next/link";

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
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <h2 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-white">
        {slice.primary.title}
      </h2>

      {allTechnologies.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedTechs.includes(tech)
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <Link
            key={job.id}
            href={`/opportunities/${job.uid}`}
            className="rounded-lg border border-zinc-200 p-6 transition-shadow hover:shadow-md dark:border-zinc-800"
          >
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
              {job.data.title}
            </h3>
            {job.data.date && (
              <p className="mb-3 text-sm text-zinc-500">
                {new Date(job.data.date).toLocaleDateString("fr-FR")}
              </p>
            )}
            {job.data.technologies && job.data.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {job.data.technologies.map((item, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {item.technology}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p className="text-center text-zinc-500">Aucune opportunité trouvée.</p>
      )}
    </section>
  );
};

export default AllOpportunities;
