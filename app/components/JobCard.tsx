import Link from "next/link";
import Image from "next/image";

type JobCardProps = {
  uid: string;
  title: string | null;
  date: string | null;
  technologies: { technology: string | null }[];
  description: string;
};

export default function JobCard({ uid, title, date, technologies, description }: JobCardProps) {
  const techList = technologies
    ?.filter((t) => t.technology)
    .map((t) => t.technology)
    .join(", ");

  return (
    <Link
      href={`/jobs/${uid}`}
      className="block rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-bold text-zinc-900">{title}</h3>
        <Image src="/save.svg" alt="" width={20} height={20} className="shrink-0 mt-0.5" />
      </div>
      {date && (
        <div className="mt-2 flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path d="M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3.01 3.9 3.01 5L3 19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM7 10H9V12H7V10ZM11 10H13V12H11V10ZM15 10H17V12H15V10Z" fill="#2175D9"/>
          </svg>
          <span className="text-sm text-blue">{new Date(date).toLocaleDateString("fr-FR")}</span>
        </div>
      )}
      {techList && (
        <div className="mt-1 flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path d="M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z" fill="#2175D9"/>
          </svg>
          <span className="text-sm text-blue">{techList}</span>
        </div>
      )}
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-zinc-600 line-clamp-3">{description}</p>
      )}
    </Link>
  );
}
