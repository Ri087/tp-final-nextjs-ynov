import Image from "next/image";

type SectionTitleProps = {
  title: string;
  count?: number;
};

export default function SectionTitle({ title, count }: SectionTitleProps) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h2 className="text-3xl font-bold text-zinc-900">{title}</h2>
        <div className="mt-2 h-1 w-24 rounded bg-blue" />
      </div>
      {count !== undefined && (
        <div className="flex items-center gap-2 text-blue">
          <Image src="/work.svg" alt="" width={20} height={20} />
          <span className="text-sm font-medium">{count} offres</span>
        </div>
      )}
    </div>
  );
}
