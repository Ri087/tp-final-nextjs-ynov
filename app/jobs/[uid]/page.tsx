import { createClient } from "@/prismicio";
import { notFound } from "next/navigation";
import { PrismicRichText } from "@prismicio/react";
import Link from "next/link";
import Image from "next/image";

export default async function JobPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const client = createClient();

  const job = await client.getByUID("job_opening", uid).catch(() => null);
  if (!job) notFound();

  const techList = job.data.technologies
    ?.filter((t) => t.technology)
    .map((t) => t.technology)
    .join(", ");

  return (
    <>
      <div>
        <Link
          href="/jobs"
          className="inline-block rounded bg-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue/90"
        >
          &lt; Retour aux offres
        </Link>
      </div>

      <article className="rounded-lg bg-white p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-zinc-900">{job.data.title}</h1>
          <Image src="/save.svg" alt="" width={24} height={24} className="shrink-0 mt-1" />
        </div>

        {job.data.date && (
          <div className="mt-3 flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H9V12H7V10ZM11 10H13V12H11V10ZM15 10H17V12H15V10Z" fill="#2175D9"/>
            </svg>
            <span className="text-sm text-blue">{new Date(job.data.date).toLocaleDateString("fr-FR")}</span>
          </div>
        )}

        {techList && (
          <div className="mt-1 flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z" fill="#2175D9"/>
            </svg>
            <span className="text-sm text-blue">{techList}</span>
          </div>
        )}

        <div className="mt-6 text-sm leading-relaxed text-zinc-600">
          <PrismicRichText field={job.data.description} />
        </div>
      </article>
    </>
  );
}
