"use client";

import { useProfileStore } from "@/app/store/useProfileStore";
import JobCard from "@/app/components/JobCard";

type JobData = {
  uid: string;
  title: string | null;
  date: string | null;
  technologies: { technology: string | null }[];
  description: string;
};

export default function ProfileClient({
  saveJobsTitle,
  applicationTitle,
  jobsMap,
}: {
  saveJobsTitle: string;
  applicationTitle: string;
  jobsMap: Record<string, JobData>;
}) {
  const { savedOffers, applications } = useProfileStore();

  const savedJobs = savedOffers
    .map((uid) => jobsMap[uid])
    .filter(Boolean);

  return (
    <>
      <div>
        <h3 className="text-2xl font-bold text-blue">{saveJobsTitle}</h3>
        {savedJobs.length === 0 ? (
          <p className="mt-4 text-zinc-500">Aucune offre enregistrée.</p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedJobs.map((job) => (
              <JobCard
                key={job.uid}
                uid={job.uid}
                title={job.title}
                date={job.date}
                technologies={job.technologies}
                description={job.description}
              />
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-2xl font-bold text-blue">{applicationTitle}</h3>
        {applications.length === 0 ? (
          <p className="mt-4 text-zinc-500">Aucune candidature.</p>
        ) : (
          <div className="mt-6 flex flex-col gap-6">
            {applications.map((app, i) => (
              <div key={i} className="border-b border-blue/30 pb-6">
                {app.jobDate && (
                  <div className="flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H9V12H7V10ZM11 10H13V12H11V10ZM15 10H17V12H15V10Z" fill="#2175D9"/>
                    </svg>
                    <span className="text-sm text-blue">
                      {new Date(app.jobDate).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                )}
                <h4 className="mt-1 font-bold text-zinc-900">{app.jobTitle}</h4>
                {app.technologies && (
                  <div className="mt-1 flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z" fill="#2175D9"/>
                    </svg>
                    <span className="text-sm text-blue">{app.technologies}</span>
                  </div>
                )}
                <p className="mt-2 text-sm leading-relaxed text-blue">{app.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
