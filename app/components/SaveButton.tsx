"use client";

import { useProfileStore } from "@/app/store/useProfileStore";

export default function SaveButton({ uid }: { uid: string }) {
  const { savedOffers, toggleOffer } = useProfileStore();
  const saved = savedOffers.includes(uid);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleOffer(uid);
      }}
      className="shrink-0 mt-0.5"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={saved ? "#2175D9" : "none"} stroke="#2175D9" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  );
}
