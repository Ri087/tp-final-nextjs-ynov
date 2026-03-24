import { createClient } from "@/prismicio";
import { notFound } from "next/navigation";
import { PrismicRichText } from "@prismicio/react";

export default async function JobPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const client = createClient();

  const job = await client.getByUID("job_opening", uid).catch(() => null);
  if (!job) notFound();

  return (
    <article>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
        {job.data.title}
      </h1>
      {job.data.date && (
        <p className="mt-2 text-sm text-zinc-500">
          {new Date(job.data.date).toLocaleDateString("fr-FR")}
        </p>
      )}
      {job.data.technologies && job.data.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {job.data.technologies.map((item, i) => (
            <span
              key={i}
              className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {item.technology}
            </span>
          ))}
        </div>
      )}
      <div className="prose mt-8 max-w-none dark:prose-invert">
        <PrismicRichText field={job.data.description} />
      </div>
    </article>
  );
}
