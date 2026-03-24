import { create } from "zustand";
import { persist } from "zustand/middleware";

type Application = {
  jobUid: string;
  jobTitle: string;
  jobDate: string;
  technologies: string;
  text: string;
  date: string;
};

type ProfileState = {
  savedOffers: string[];
  applications: Application[];
  toggleOffer: (uid: string) => void;
  addApplication: (app: Application) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      savedOffers: [],
      applications: [],
      toggleOffer: (uid) =>
        set((state) => ({
          savedOffers: state.savedOffers.includes(uid)
            ? state.savedOffers.filter((id) => id !== uid)
            : [...state.savedOffers, uid],
        })),
      addApplication: (app) =>
        set((state) => ({
          applications: [...state.applications, app],
        })),
    }),
    { name: "profile-store" },
  ),
);
