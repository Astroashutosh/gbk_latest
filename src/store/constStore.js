import { create } from "zustand";
import { persist } from "zustand/middleware";

const useConstStore = create(
  persist(
    (set) => ({
      // baseUrl: "https://demo.dsvinfosolutions.com/nadplus/api/",
      baseUrl: "https://demo.dsvinfosolutions.com/nadplus_ecommerce/api/",
      user_pending_id: null,
      registrationData: null,

      paymentData: null,

      setUserPendingId: (id) => set({ user_pending_id: id }),
      setRegistrationData: (data) => set({ registrationData: data }),

      setPaymentData: (data) => set({ paymentData: data }),

      resetRegistrationFlow: () =>
        set({
          user_pending_id: null,
          registrationData: null,
          paymentData: null,
        }),
    }),
    {
      name: "nadplus-storage",
      partialize: (state) => ({
        user_pending_id: state.user_pending_id,
        registrationData: state.registrationData,
        paymentData: state.paymentData, 
      }),
    }
  )
);

export default useConstStore;




// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// const useConstStore = create(
//   persist(
//     (set) => ({
//       baseUrl: "https://demo.dsvinfosolutions.com/nadplus/api/",

//       user_pending_id: null,
//       registrationData: null,

//       setUserPendingId: (id) => set({ user_pending_id: id }),
//       setRegistrationData: (data) => set({ registrationData: data }),

//       // 🔥 IMPORTANT RESET
//       resetRegistrationFlow: () =>
//         set({
//           user_pending_id: null,
//           registrationData: null,
//         }),
//     }),
//     {
//       name: "nadplus-storage",
//       partialize: (state) => ({
//         user_pending_id: state.user_pending_id,
//         registrationData: state.registrationData,
//       }),
//     }
//   )
// );


// export default useConstStore;

