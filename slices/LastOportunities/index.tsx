import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { createClient } from "@/prismicio";
import Link from "next/link";

export type LastOportunitiesProps =
  SliceComponentProps<Content.LastOportunitiesSlice>;

const LastOportunities: FC<LastOportunitiesProps> = async ({ slice }) => {
  const client = createClient();
  const jobOpenings = await client.getAllByType("job_opening", {
    limit: 6,
    orderings: [{ field: "my.job_opening.date", direction: "desc" }],
  });

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <h2 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-white">
        {slice.primary.title}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobOpenings.map((job) => (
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
    </section>
  );
};

export default LastOportunities;
