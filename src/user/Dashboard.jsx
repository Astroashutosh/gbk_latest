import Details from "../components/dashboard/Details";
import MainStrip from "../components/dashboard/MainStrip";
import ReferralLink from "../components/dashboard/ReferralLink";
import StripInfo from "../components/dashboard/StripInfo";
import TopDetails from "../components/dashboard/TopDetails";

// import useDashboardStore from "../store/dashboardStore";
// import useConstStore from "../store/constStore";
// import useAuthStore from "../store/authStore"; // 👈 TOKEN
// import Transactions from "../components/dashboard/Transactions";

// export default function Dashboard() {
//   const baseUrl = useConstStore((state) => state.baseUrl);
//   const token = useAuthStore((state) => state.token); // 👈 GET TOKEN

//   const setDashboardData = useDashboardStore(
//     (state) => state.setDashboardData
//   );

//   useEffect(() => {
//     if (!token) {
//       console.warn("No token found ❌");
//       return;
//     }

//     const fetchDashboard = async () => {
//       try {
//         const res = await fetch(`${baseUrl}home`, {
//           method: "GET",
//           headers: {
//             Accept: "application/json",
//             Authorization: `Bearer ${token}`, // 🔥 REQUIRED
//           },
//         });

//         if (!res.ok) {
//           const text = await res.text();
//           console.error("Dashboard API Error ❌", text);
//           return;
//         }

//         const data = await res.json();
//         console.log("Dashboard API Response ✅", data);

//         setDashboardData(data);

//       } catch (error) {
//         console.error("Dashboard API Failed ❌", error);
//       }
//     };

//     fetchDashboard();
//   }, [baseUrl, token, setDashboardData]);

//   return (
//     <div className="p-6">
//       <h1 className="!text-4xl !font-bold !text-black mb-6">
//         Dashboard
//       </h1>

//       <ReferralLinks />
//       <Cards />
//       <Subscription />
//       <Transactions/>
//     </div>
//   );
// }





// import React from "react";

// export default function Dashboard() {
//   return (
//     <div className="w-full bg-gradient-to-b from-[#f4f8fd] to-[#e9f0fa] p-4 sm:p-6 lg:p-8">
//       {/* TOP SUMMARY */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Total GBK Balance</p>
//           <p className="text-2xl font-bold text-[#0f2a44]">5,250 <span className="text-base">GBK</span></p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Utility Status</p>
//           <span className="inline-block mt-1 px-4 py-1 text-sm font-semibold rounded-full bg-gradient-to-r from-[#1fbf75] to-[#17a864] text-white">ACTIVE</span>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Total Earnings</p>
//           <p className="text-2xl font-bold text-[#0f2a44]">12,800 <span className="text-base">GBK</span></p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Total Withdrawn</p>
//           <p className="text-2xl font-bold text-[#0f2a44]">4,500 <span className="text-base">GBK</span></p>
//         </div>
//       </div>

//       {/* BUILDER BACKGROUND STRIP */}
//       <div
//         className="relative rounded-2xl px-4 sm:px-6 lg:px-0  mb-10"
//         style={{
//           // backgroundImage:
//           //   "linear-gradient(90deg, rgba(30,100,200,0.15), rgba(76,175,80,0.15)), url('')",
//           background: "white",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="h-10 px-4 sm:px-6 lg:px-8 rounded-t-xl bg-gradient-to-r from-[#1e64c8] via-[#2a72d4] to-[#2e8b57]" />


//         <div className="grid grid-cols-1 lg:grid-cols-3 items-center">
//           {/* Alpha */}
//           <div className="relative z-10 -mt-33 ms-18">
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-sm mx-auto">
//               <div className="bg-gradient-to-r from-[#1e64c8] to-[#0f4aa0] text-white text-center font-semibold py-2">GBK Builder Alpha</div>
//               <div className="p-4 text-center">
//                 <p className="text-sm text-gray-500">Team Volume</p>
//                 <div className="mt-2 rounded-lg bg-gradient-to-r from-[#1e64c8] to-[#0f4aa0] text-white font-bold text-xl py-2">1,000 GBK</div>
//               </div>
//             </div>
//           </div>

//           {/* Matched Volume */}
//           <div className="relative z-20 lg:mt-16 flex justify-center">
//             <div className="bg-gradient-to-br from-[#1e64c8] to-[#0f4aa0] text-white rounded-2xl px-6 sm:px-10 py-6 text-center shadow-2xl border-4 border-white 
//                   w-full max-w-[600px] lg:max-w-[1400px]">
//               <p className="text-sm">Matched Volume</p>
//               <p className="text-3xl font-bold">
//                 800 <span className="text-lg">GBK</span>
//               </p>
//             </div>
//           </div>


//           {/* Beta */}
//           <div className="relative z-10 -mt-33 me-18">
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-sm mx-auto">
//               <div className="bg-gradient-to-r from-[#4caf50] to-[#2e8b57] text-white text-center font-semibold py-2">GBK Builder Beta</div>
//               <div className="p-4 text-center">
//                 <p className="text-sm text-gray-500">Team Volume</p>
//                 <div className="mt-2 rounded-lg bg-gradient-to-r from-[#4caf50] to-[#2e8b57] text-white font-bold text-xl py-2">800 GBK</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM STATS */}
//       <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Today’s Matching Bonus</p>
//           <p className="text-xl font-bold">80 GBK</p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Total Matching Earned</p>
//           <p className="text-xl font-bold">3,600 GBK</p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Carry Forward Volume</p>
//           <p className="text-xl font-bold">200 GBK</p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Carry Forward Volume</p>
//           <p className="text-xl font-bold">200 GBK</p>
//         </div>
//         <div className="bg-white rounded-xl shadow-md p-4 text-center">
//           <p className="text-sm text-gray-500">Matching Bonus</p>
//           <p className="text-xl font-bold text-[#2e8b57]">10%</p>
//         </div>
//       </div>
//     </div>
//   );
// }


// export default function Dashboard() {
//   return (
//     <>
//       <div className="w-full bg-[#f4f8fd] p-4 sm:p-6 lg:p-8">

//         {/* ===== TOP SUMMARY ===== */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           {[
//             ["Total GBK Balance", "5,250 GBK"],
//             ["Utility Status", "ACTIVE", true],
//             ["Total Earnings", "12,800 GBK"],
//             ["Total Withdrawn", "4,500 GBK"],
//           ].map(([label, value, badge], i) => (
//             <div key={i} className="bg-white rounded-xl shadow text-center p-4">
//               <p className="text-[13px] text-gray-500">{label}</p>
//               {badge ? (
//                 <span className="inline-block mt-2 px-4 py-1 text-xs font-semibold rounded-full bg-green-500 text-white">
//                   ACTIVE
//                 </span>
//               ) : (
//                 <p className="text-[22px] font-semibold text-[#1b2b44]">
//                   {value}
//                 </p>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* ===== MAIN STRIP ===== */}
//         <div className="relative rounded-2xl bg-white shadow mb-10 ">

//           {/* ===== STRIP HEADER ===== */}
//           <div className="relative h-[40px] w-full rounded-t-2xl bg-gradient-to-r from-[#1e64c8] via-[#3fa9f5] to-[#3fa96b]" />

//           {/* BACKGROUND STRIP IMAGE */}
//           <div
//             className="absolute inset-0 top-[20px]"
//             style={{
//               backgroundImage: "url('/images/strip-bg.png')",
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//             }}
//           />

//           {/* CONTENT */}
//           <div className="relative px-4 sm:px-6 lg:px-10 py-0">

//             {/* GRID */}
//             <div className="relative grid grid-cols-1 lg:grid-cols-3 items-end gap-6">

//               {/* ===== ALPHA CARD ===== */}
//               <div className="relative z-10 lg:translate-y-[-50px]">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//                   <div
//                     className="h-14 flex items-center justify-center text-white font-semibold"
//                     style={{
//                       backgroundImage:
//                         "url('https://png.pngtree.com/thumb_back/fh260/background/20211031/pngtree-abstract-bg-image_914283.png')",
//                       backgroundSize: "cover",
//                     }}
//                   >
//                     GBK Builder Alpha
//                   </div>

//                   <div className="p-4 text-center">
//                     <p className="text-xs text-gray-500">Team Volume</p>
//                     <div className="mt-2 py-2 rounded-md bg-[#1e64c8] text-white font-semibold">
//                       1,000 GBK
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div></div>
//               {/* ===== MATCHED VOLUME (OVERLAPPING CARD) ===== */}
//               <div
//                 className="
//                 relative
//                 lg:absolute
//                 lg:left-1/2
//                 lg:top-[30px]
//                 lg:-translate-x-1/2
//                 z-30
//                 flex
//                 justify-center
//                 w-full
//               "
//               >
//                 <div
//                   className="
//                   w-full
//                   max-w-md
//                   rounded-2xl
//                   text-center
//                   text-white
//                   shadow-2xl
//                   border border-white
//                 "
//                   style={{
//                     backgroundImage:
//                       "url('https://images.pond5.com/4k-3d-sci-fi-background-footage-247510963_iconl.jpeg')",
//                     backgroundSize: "cover",
//                   }}
//                 >
//                   <div className="py-10 px-6">
//                     <p className="text-sm opacity-90">Matched Volume</p>
//                     <p className="text-4xl font-bold">
//                       800 <span className="text-lg font-medium">GBK</span>
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* ===== BETA CARD ===== */}
//               <div className="relative z-10 lg:translate-y-[-50px]">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//                   <div
//                     className="h-14 flex items-center justify-center text-white font-semibold"
//                     style={{
//                       backgroundImage:
//                         "url('https://www.actualidadhardware.com/wp-content/uploads/2013/11/background.jpg')",
//                       backgroundSize: "cover",
//                     }}
//                   >
//                     GBK Builder Beta
//                   </div>

//                   <div className="p-4 text-center">
//                     <p className="text-xs text-gray-500">Team Volume</p>
//                     <div className="mt-2 py-2 rounded-md bg-[#3fa96b] text-white font-semibold">
//                       800 GBK
//                     </div>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* ===== BOTTOM STATS ===== */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
//           {[
//             ["Today's Matching Bonus", "80 GBK"],
//             ["Total Matching Earned", "3,600 GBK"],
//             ["Carry Forward Volume", "200 GBK"],
//             ["Carry Forward Volume", "200 GBK"],
//             ["Matching Bonus", "10%"],
//           ].map(([label, value], i) => (
//             <div key={i} className="bg-white rounded-xl shadow p-4 text-center">
//               <p className="text-xs text-gray-500">{label}</p>
//               <p className="text-lg font-semibold text-[#1b2b44]">{value}</p>
//             </div>
//           ))}
//         </div>

//       </div>

//       {/* ===== INFO STRIP ===== */}
//       <div className="w-full bg-[#eef4fb] rounded-xl px-4 py-3 shadow-sm mb-6">
//         <div className="flex flex-wrap items-center justify-between gap-4">

//           {/* ITEM */}
//           <div className="flex items-center gap-2 min-w-[220px]">
//             <div className="w-8 h-8 rounded-full bg-[#2c6fd6] flex items-center justify-center text-white text-sm">
//               🤝
//             </div>
//             <p className="text-sm font-medium text-[#1b2b44]">
//               Equal Team Matching
//             </p>
//           </div>

//           {/* ITEM */}
//           <div className="flex items-center gap-2 min-w-[220px]">
//             <div className="w-8 h-8 rounded-full bg-[#2c6fd6] flex items-center justify-center text-white text-sm">
//               ⚖️
//             </div>
//             <p className="text-sm font-medium text-[#1b2b44]">
//               Weaker Team Volume Basis
//             </p>
//           </div>

//           {/* ITEM */}
//           <div className="flex items-center gap-2 min-w-[220px]">
//             <div className="w-8 h-8 rounded-full bg-[#3fa96b] flex items-center justify-center text-white text-sm">
//               🔄
//             </div>
//             <p className="text-sm font-medium text-[#1b2b44]">
//               Daily Automated Bonus
//             </p>
//           </div>

//           {/* ITEM */}
//           <div className="flex items-center gap-2 min-w-[220px]">
//             <div className="w-8 h-8 rounded-full bg-[#3fa96b] flex items-center justify-center text-white text-sm">
//               📦
//             </div>
//             <p className="text-sm font-medium text-[#1b2b44]">
//               Unused Volume Carry Forward
//             </p>
//           </div>

//         </div>
//       </div>
//     </>

//   );
// }


// export default function Dashboard() {
//   return (
//     <>
//       <div className="w-full bg-[#f4f8fd] p-4 sm:p-6 lg:p-8">

//         {/* ===== TOP SUMMARY ===== */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//           {[
//             ["Total GBK Balance", "5,250 GBK"],
//             ["Utility Status", "ACTIVE", true],
//             ["Total Earnings", "12,800 GBK"],
//             ["Total Withdrawn", "4,500 GBK"],
//           ].map(([label, value, badge], i) => (
//             <div key={i} className="bg-white rounded-xl shadow text-center p-4">

//               {/* ===== HEADING WITH LINES ===== */}
//               <div className="flex items-center gap-2 mb-1">
//                 <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
//                 <p className="text-[12px] sm:text-[13px] font-medium text-[#6b7a90] whitespace-nowrap">
//                   {label}
//                 </p>
//                 <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
//               </div>

//               {badge ? (
//                 <span className="inline-block mt-2 px-8 py-[5px] text-[16px] font-bold rounded-lg bg-[#22c55e] text-white">
//                   ACTIVE
//                 </span>
//               ) : (
//                 <p className="mt-1 text-[20px] sm:text-[22px] lg:text-[24px] font-bold text-[#044794]">
//                   {value}
//                 </p>
//               )}
//             </div>
//           ))}
//         </div>


//         {/* ===== MAIN STRIP ===== */}
//         <div className="relative rounded-2xl bg-white shadow mb-10">


//           <div className="relative h-[40px] w-full rounded-t-2xl bg-gradient-to-r from-[#1e64c8] via-[#3fa9f5] to-[#3fa96b]" />

//           {/* BACKGROUND IMAGE */}
//           <div
//             className="absolute inset-0 top-[20px]"
//             style={{
//               backgroundImage: "url('/images/strip-bg.png')",
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//             }}
//           />

//           <div className="relative px-4 sm:px-6 lg:px-10">

//             <div className="relative grid grid-cols-1 lg:grid-cols-3 items-end gap-6">

//               {/* ===== ALPHA ===== */}
//               {/* <div className="relative z-10 lg:-translate-y-[50px]">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//                   <div
//                     className="h-14 flex items-center justify-center text-white text-[14px] font-semibold"
//                     style={{
//                       backgroundImage:
//                         "url('https://png.pngtree.com/thumb_back/fh260/background/20211031/pngtree-abstract-bg-image_914283.png')",
//                       backgroundSize: "cover",
//                     }}
//                   >
//                     GBK Builder Alpha
//                   </div>

//                   <div className="p-4 text-center">
//                     <p className="text-[12px] font-medium text-[#6b7a90]">
//                       Team Volume
//                     </p>
//                     <div className="mt-2 py-2 rounded-md bg-[#1e64c8] text-white text-[16px] lg:text-[24px] font-bold">
//                       1,000 <span className="text-[13px] font-semibold">GBK</span>
//                     </div>
//                   </div>
//                 </div>
//               </div> */}
//             {/* ===== ALPHA ===== */}
// <div className="relative z-10 lg:-translate-y-[50px]">
//   <div className="bg-white rounded-xl shadow-lg overflow-hidden">

//     {/* HEADER WITH CURVE */}
//     <div className="relative h-14 flex items-center px-4 text-white text-[14px] font-semibold
//       bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]">
//       GBK Builder Alpha

//       {/* bottom curve */}
//       <div className="absolute bottom-[-8px] left-0 w-full h-[16px] bg-white rounded-t-[100%]" />
//     </div>

//     {/* CONTENT */}
//     <div className="p-4 text-center">

//       {/* HEADING LEFT + LINE RIGHT */}
//       <div className="flex items-center gap-2 mb-2">
//         <p className="text-[12px] font-medium text-[#6b7a90] whitespace-nowrap">
//           Team Volume
//         </p>
//         <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
//       </div>

//       {/* VALUE */}
//       <div className="mt-2 py-2 rounded-md text-white text-[16px] lg:text-[24px] font-bold
//         bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]">
//         1,000{" "}
//         <span className="text-[13px] font-semibold opacity-90">GBK</span>
//       </div>

//     </div>
//   </div>
// </div>


//               <div></div>

//               {/* ===== MATCHED VOLUME ===== */}
//        {/* ===== MATCHED VOLUME ===== */}
// <div className="relative lg:absolute lg:left-1/2 lg:top-[30px] lg:-translate-x-1/2 z-30 flex justify-center w-full">
//   <div className="w-full max-w-md rounded-2xl text-center text-white shadow-2xl relative
//     bg-gradient-to-br from-[#0f2a44] via-[#123a63] to-[#0a1f33]">

//     {/* WHITE BORDER */}
//     <div className="absolute inset-0 rounded-2xl border-[10px] border-white pointer-events-none" />
//     <div className="absolute inset-0 rounded-2xl ring-1 ring-white/40 pointer-events-none" />

//     <div className="relative py-8 sm:py-10 px-6">
//       <p className="text-[24px] sm:text-[14px] font-medium opacity-90">
//         Matched Volume
//       </p>

//       <p className="text-[28px] sm:text-[32px] lg:text-[36px] font-extrabold">
//         800
//         <span className="ml-1 text-[14px] sm:text-[15px] font-semibold opacity-90">
//           GBK
//         </span>
//       </p>
//     </div>

//   </div>
// </div>


//               {/* ===== BETA ===== */}
//            {/* ===== BETA ===== */}
// <div className="relative z-10 lg:-translate-y-[50px]">
//   <div className="bg-white rounded-xl shadow-lg overflow-hidden">

//     {/* HEADER WITH CURVE */}
//     <div className="relative h-14 flex items-center px-4 text-white text-[14px] font-semibold
//       bg-gradient-to-r from-[#2fa36b] to-[#4cd18a]">
//       GBK Builder Beta

//       <div className="absolute bottom-[-8px] left-0 w-full h-[16px] bg-white rounded-t-[100%]" />
//     </div>

//     {/* CONTENT */}
//     <div className="p-4 text-center">

//       {/* HEADING LEFT + LINE RIGHT */}
//       <div className="flex items-center gap-2 mb-2">
//         <p className="text-[12px] font-medium text-[#6b7a90] whitespace-nowrap">
//           Team Volume
//         </p>
//         <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
//       </div>

//       {/* VALUE */}
//       <div className="mt-2 py-2 rounded-md text-white text-[16px] lg:text-[24px] font-bold
//         bg-gradient-to-r from-[#2fa36b] to-[#4cd18a]">
//         800{" "}
//         <span className="text-[13px] font-semibold opacity-90">GBK</span>
//       </div>

//     </div>
//   </div>
// </div>


//             </div>
//           </div>
//         </div>

//         {/* ===== BOTTOM STATS ===== */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
//           {[
//             ["Today's Matching Bonus", "80 GBK"],
//             ["Total Matching Earned", "3,600 GBK"],
//             ["Carry Forward Volume", "200 GBK"],
//             ["Carry Forward Volume", "200 GBK"],
//             ["Matching Bonus", "10%"],
//           ].map(([label, value], i) => (
//             <div key={i} className="bg-white rounded-xl shadow p-4 text-center">

//               {/* HEADING */}
//               <p className="text-[16px] font-medium text-[#022752]">
//                 {label}
//               </p>

//               {/* UNDERLINE (IMAGE LIKE) */}
//               <div className="mx-auto mt-2 mb-2 h-[1px] w-[60%] rounded-full bg-gradient-to-r from-[#1e64c8] to-[#3fa96b]" />

//               {/* VALUE */}
//               <p className="text-[16px] sm:text-[17px] lg:text-[24px] font-bold text-[#044794]">
//                 {value}
//               </p>

//             </div>
//           ))}
//         </div>

//       </div>

//       {/* ===== INFO STRIP ===== */}
//       <div className="w-full bg-[#eef4fb] rounded-xl px-4 py-3 shadow-sm mb-6">
//         <div className="flex flex-wrap items-center justify-between gap-4">

//           {[
//             ["🤝", "Equal Team Matching", "#2c6fd6"],
//             ["⚖️", "Weaker Team Volume Basis", "#2c6fd6"],
//             ["🔄", "Daily Automated Bonus", "#3fa96b"],
//             ["📦", "Unused Volume Carry Forward", "#3fa96b"],
//           ].map(([icon, text, color], i) => (
//             <div key={i} className="flex items-center gap-2 min-w-[220px]">
//               <div
//                 className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg"
//                 style={{ backgroundColor: color }}
//               >
//                 {icon}
//               </div>
//               <p className="text-[16px] font-semibold text-[#044794]">
//                 {text}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }






export default function Dashboard() {
  return (
    <>
      <div className="w-full bg-[#f4f8fd] p-4 sm:p-6 lg:p-8">

        <TopDetails />
        <MainStrip />
        <Details />


        <StripInfo />
        <ReferralLink />

      </div>


    </>
  );
}










