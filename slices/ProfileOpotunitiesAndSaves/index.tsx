import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import SectionTitle from "@/app/components/SectionTitle";
import ProfileClient from "./ProfileClient";

type JobData = {
  uid: string;
  title: string | null;
  date: string | null;
  technologies: { technology: string | null }[];
  description: string;
};

type ProfileOpotunitiesAndSavesProps =
  SliceComponentProps<Content.ProfileOpotunitiesAndSavesSlice> & {
    context: {
      jobsMap: Record<string, JobData>;
    };
  };

const ProfileOpotunitiesAndSaves: FC<ProfileOpotunitiesAndSavesProps> = ({
  slice,
  context,
}) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full flex flex-col gap-y-10"
    >
      <SectionTitle title={slice.primary.title || "Bienvenue"} />
      <ProfileClient
        saveJobsTitle={slice.primary.save_jobs || "Offres enregistrées"}
        applicationTitle={slice.primary.application_text || "Historique des candidatures"}
        jobsMap={context?.jobsMap ?? {}}
      />
    </section>
  );
};

export default ProfileOpotunitiesAndSaves;
