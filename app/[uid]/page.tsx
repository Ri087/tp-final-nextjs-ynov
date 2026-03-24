import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { notFound } from "next/navigation";

export default async function GenericPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const client = createClient();

  const page = await client.getByUID("page", uid).catch(() => null);
  if (!page) notFound();

  return <SliceZone slices={page.data.slices} components={components} />;
}
