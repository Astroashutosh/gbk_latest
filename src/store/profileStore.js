import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

const useProfileStore = create(
  devtools(
    persist(
      (set) => ({
        profileData: null,
        setProfileData: (data) => set({ profileData: data }),
        resetProfile: () => set({ profileData: null }),
      }),
      {
        name: "profile-storage",
        getStorage: () => sessionStorage,
      }
    ),
    { name: "ProfileStore" }
  )
);

export default useProfileStore;
