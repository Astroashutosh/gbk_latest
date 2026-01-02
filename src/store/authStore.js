// import { create } from "zustand";
// import { persist, devtools, createJSONStorage } from "zustand/middleware";

// const initialState = {
//   user: null,
//   token: null,
//   isAuthenticated: false,
// };

// const useAuthStore = create(
//   devtools(
//     persist(
//       (set) => ({
//         ...initialState,

//         login: (token, user) =>
//           set({
//             token,
//             user,
//             isAuthenticated: true,
//           }),

//         logout: () =>
//           set({
//             ...initialState,
//           }),
//       }),
//       {
//         name: "auth-storage",
//         storage: createJSONStorage(() => sessionStorage),
//         version: 1,
//       }
//     ),
//     { name: "AuthStore" }
//   )
// );

// export default useAuthStore;






import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

const useAuthStore = create(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        login: (token, user) =>
          set({
            token,
            user,
            isAuthenticated: true,
          }),

        logout: () =>
          set({
            ...initialState,
          }),
      }),
      {
        name: "auth-storage",
        storage: createJSONStorage(() => sessionStorage),
        version: 1,
        migrate: (state) => state,

      }
    ),
    { name: "AuthStore" }
  )
);

export default useAuthStore;
