import { createClient } from "@/prismicio";
import { notFound } from "next/navigation";
import { PrismicRichText } from "@prismicio/react";
import Link from "next/link";
import SectionTitle from "@/app/components/SectionTitle";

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
    <>
      <div>
        <Link
          href="/jobs"
          className="inline-block rounded bg-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue/90"
        >
          &lt; Voir toutes les offres
        </Link>
      </div>

      <SectionTitle title={job.data.title || "Offre"} />

      {job.data.date && (
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H9V12H7V10ZM11 10H13V12H11V10ZM15 10H17V12H15V10Z" fill="#2175D9"/>
          </svg>
          <span className="text-sm text-blue">{new Date(job.data.date).toLocaleDateString("fr-FR")}</span>
        </div>
      )}

      {job.data.technologies && job.data.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {job.data.technologies
            .filter((t) => t.technology)
            .map((item, i) => (
              <Link
                key={i}
                href={`/jobs/tag/${encodeURIComponent(item.technology!)}`}
                className="rounded border border-zinc-300 bg-white px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-blue hover:text-blue"
              >
                {item.technology}
              </Link>
            ))}
        </div>
      )}

      <div className="text-sm leading-relaxed text-zinc-800">
        <PrismicRichText field={job.data.description} />
      </div>

      <form className="flex flex-col gap-4">
        <textarea
          name="message"
          placeholder="Postuler à cette offre ..."
          className="w-full resize-none rounded border border-zinc-300 bg-white p-4 text-sm text-blue placeholder:text-blue/60 focus:border-blue focus:outline-none"
          rows={5}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded bg-blue px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue/90"
          >
            Envoyer
          </button>
        </div>
      </form>
    </>
  );
}
