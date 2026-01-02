import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

const useDashboardStore = create(
  devtools(
    persist(
      (set) => ({
        dashboardData: null,

        setDashboardData: (data) => set({ dashboardData: data }),

        resetDashboard: () =>
          set({
            dashboardData: null,
          }),
      }),
      {
        name: "dashboard-storage",
        getStorage: () => sessionStorage,
      }
    ),
    { name: "DashboardStore" }
  )
);

export default useDashboardStore;
