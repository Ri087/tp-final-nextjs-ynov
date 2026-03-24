"use client";

import { useState } from "react";
import { useProfileStore } from "@/app/store/useProfileStore";

type ApplyFormProps = {
  jobUid: string;
  jobTitle: string;
  jobDate: string;
  technologies: string;
};

export default function ApplyForm({ jobUid, jobTitle, jobDate, technologies }: ApplyFormProps) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const addApplication = useProfileStore((s) => s.addApplication);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;

    addApplication({
      jobUid,
      jobTitle,
      jobDate,
      technologies,
      text: message,
      date: new Date().toISOString(),
    });

    setMessage("");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Postuler à cette offre ..."
        className="w-full resize-none rounded border border-zinc-300 bg-white p-4 text-sm text-blue placeholder:text-blue/60 focus:border-blue focus:outline-none"
        rows={5}
      />
      <div className="flex items-center justify-between">
        {sent && <p className="text-sm text-green-600">Candidature envoyée !</p>}
        {!sent && <span />}
        <button
          type="submit"
          className="rounded bg-blue px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue/90"
        >
          Envoyer
        </button>
      </div>
    </form>
  );
}
