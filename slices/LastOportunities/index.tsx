import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { createClient } from "@/prismicio";
import Image from "next/image";
import Link from "next/link";
import JobCard from "@/app/components/JobCard";
import SectionTitle from "@/app/components/SectionTitle";

export type LastOportunitiesProps =
  SliceComponentProps<Content.LastOportunitiesSlice>;

function getDescription(description: unknown): string {
  if (!Array.isArray(description)) return "";
  return description.map((block: { text?: string }) => block.text || "").join(" ");
}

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
      className="w-full"
    >
      <div className="-mx-6 -mt-10">
        <Image
          src="/banner-home.png"
          alt="Banner"
          width={1200}
          height={300}
          className="h-48 w-full object-cover md:h-64"
          priority
        />
      </div>

      <div className="mt-10">
        <SectionTitle title={slice.primary.title || "Nos dernières opportunités"} />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jobOpenings.map((job) => (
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

      <div className="mt-8 flex justify-center">
        <Link
          href="/jobs"
          className="rounded bg-blue px-6 py-2.5 text-sm font-medium italic text-white transition-colors hover:bg-blue/90"
        >
          Voir toutes les offres
        </Link>
      </div>
    </section>
  );
};

export default LastOportunities;
