import { createClient } from "@/prismicio";
import Link from "next/link";
import JobCard from "@/app/components/JobCard";
import SectionTitle from "@/app/components/SectionTitle";

function getDescription(description: unknown): string {
  if (!Array.isArray(description)) return "";
  return description.map((block: { text?: string }) => block.text || "").join(" ");
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tech: string }>;
}) {
  const { tech } = await params;
  const decodedTech = decodeURIComponent(tech);
  const client = createClient();

  const allJobs = await client.getAllByType("job_opening", {
    orderings: [{ field: "my.job_opening.date", direction: "desc" }],
  });

  const filteredJobs = allJobs.filter((job) =>
    job.data.technologies?.some(
      (item) => item.technology?.toLowerCase() === decodedTech.toLowerCase()
    )
  );

  return (
    <>
      <div>
        <Link
          href="/jobs"
          className="inline-block rounded bg-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue/90"
        >
          &lt; Voir toutes les offres
        </Link>
      </div>

      <SectionTitle title={decodedTech} count={filteredJobs.length} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            uid={job.uid!}
            title={job.data.title}
            date={job.data.date}
            technologies={job.data.technologies ?? []}
            description={getDescription(job.data.description)}
          />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p className="text-center text-zinc-500">Aucune opportunité trouvée pour cette technologie.</p>
      )}
    </>
  );
}
