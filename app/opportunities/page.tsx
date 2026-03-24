import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

export default async function OpportunitiesPage() {
  const client = createClient();
  const page = await client.getByUID("page", "opportunities");
  const jobOpenings = await client.getAllByType("job_opening", {
    orderings: [{ field: "my.job_opening.date", direction: "desc" }],
  });

  return (
    <SliceZone
      slices={page.data.slices}
      components={components}
      context={{ jobOpenings }}
    />
  );
}
