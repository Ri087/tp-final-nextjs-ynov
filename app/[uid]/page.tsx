import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { notFound } from "next/navigation";

function getDescription(description: unknown): string {
  if (!Array.isArray(description)) return "";
  return description.map((block: { text?: string }) => block.text || "").join(" ");
}

export default async function GenericPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const client = createClient();

  const page = await client.getByUID("page", uid).catch(() => null);
  if (!page) notFound();

  const allJobs = await client.getAllByType("job_opening");
  const jobsMap = Object.fromEntries(
    allJobs.map((job) => [
      job.uid,
      {
        uid: job.uid!,
        title: job.data.title,
        date: job.data.date,
        technologies: job.data.technologies ?? [],
        description: getDescription(job.data.description),
      },
    ]),
  );

  return (
    <SliceZone
      slices={page.data.slices}
      components={components}
      context={{ jobsMap }}
    />
  );
}
