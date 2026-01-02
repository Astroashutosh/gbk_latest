
// const Dashboard = () => {
//     return (
//         <div className="flex-1 bg-sky-300">Dashboard</div>
//     )
// }

// export default Dashboard


// export default function Dashboard() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0b5fb3] to-[#1a75cf] p-6">

//       {/* WHITE CANVAS */}
//       <div className="bg-white rounded-2xl p-6 shadow-2xl">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-lg font-semibold text-[#0b5fb3]">
//             GBK Utility Builder 2
//           </h2>
//           <h1 className="text-2xl font-bold text-[#0b5fb3]">
//             Two-Team <span className="text-green-500">Matching</span> Bonus
//           </h1>
//         </div>

//         {/* TOP STATS */}
//         <div className="grid grid-cols-4 gap-4 mb-8">
//           <Stat title="Total GBK Balance" value="5,250 GBK" />
//           <div className="rounded-xl bg-gradient-to-r from-green-400 to-green-600 text-white text-center py-4 shadow-lg">
//             <p className="text-sm">Utility Status</p>
//             <p className="text-xl font-bold">ACTIVE</p>
//           </div>
//           <Stat title="Total Earnings" value="12,800 GBK" />
//           <Stat title="Total Withdrawn" value="4,500 GBK" />
//         </div>

//         {/* ALPHA / MATCHED / BETA */}
//         <div className="grid grid-cols-3 gap-6 items-center mb-8">

//           {/* ALPHA */}
//           <div className="rounded-xl overflow-hidden shadow-lg">
//             <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-2 font-semibold">
//               GBK Builder Alpha
//             </div>
//             <div className="bg-white text-center py-6">
//               <p className="text-sm text-gray-500">Team Volume</p>
//               <p className="text-2xl font-bold text-blue-600">1,000 GBK</p>
//             </div>
//           </div>

//           {/* MATCHED */}
//           <div className="bg-gradient-to-br from-[#1f4fbf] to-[#123a8c] border-4 border-white rounded-2xl shadow-2xl text-center py-8 text-white">
//             <p className="text-sm">Matched Volume</p>
//             <p className="text-3xl font-bold mt-1">800 GBK</p>
//           </div>

//           {/* BETA */}
//           <div className="rounded-xl overflow-hidden shadow-lg">
//             <div className="bg-gradient-to-r from-green-500 to-green-600 text-white text-center py-2 font-semibold">
//               GBK Builder Beta
//             </div>
//             <div className="bg-white text-center py-6">
//               <p className="text-sm text-gray-500">Team Volume</p>
//               <p className="text-2xl font-bold text-green-600">800 GBK</p>
//             </div>
//           </div>

//         </div>

//         {/* BONUS ROW */}
//         <div className="grid grid-cols-5 gap-4 mb-8">
//           <Stat title="Today's Matching Bonus" value="80 GBK" />
//           <Stat title="Total Matching Earned" value="3,600 GBK" />
//           <Stat title="Carry Forward Volume" value="200 GBK" />
//           <Stat title="Carry Forward Volume" value="200 GBK" />
//           <div className="rounded-xl bg-gradient-to-r from-green-400 to-green-600 text-white text-center py-4 shadow-lg">
//             <p className="text-sm">Matching Bonus</p>
//             <p className="text-xl font-bold">10%</p>
//           </div>
//         </div>

//         {/* FOOTER TAGS */}
//         <div className="grid grid-cols-4 gap-4">
//           <Badge text="Equal Team Matching" />
//           <Badge text="Weaker Team Volume Basis" />
//           <Badge text="Daily Automated Bonus" />
//           <Badge text="Unused Volume Carry Forward" />
//         </div>

//       </div>
//     </div>
//   );
// }

// /* SMALL REUSABLE COMPONENTS */

// function Stat({ title, value }) {
//   return (
//     <div className="bg-white rounded-xl shadow-lg text-center py-4">
//       <p className="text-sm text-gray-500">{title}</p>
//       <p className="text-lg font-bold text-[#0b5fb3]">{value}</p>
//     </div>
//   );
// }

// function Badge({ text }) {
//   return (
//     <div className="bg-[#eef6ff] rounded-full py-2 text-center text-sm font-semibold text-[#0b5fb3] shadow-inner">
//       {text}
//     </div>
//   );
// }



import React from "react";

export default function Dashboard() {
  return (
    <div className="w-full bg-[#f4f8fd] p-4 sm:p-6 lg:p-8">

      {/* ===== TOP SUMMARY ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          ["Total GBK Balance", "5,250 GBK"],
          ["Utility Status", "ACTIVE", true],
          ["Total Earnings", "12,800 GBK"],
          ["Total Withdrawn", "4,500 GBK"],
        ].map(([label, value, badge], i) => (
          <div key={i} className="bg-white rounded-xl shadow text-center p-4">
            <p className="text-[13px] text-gray-500">{label}</p>
            {badge ? (
              <span className="inline-block mt-2 px-4 py-1 text-xs font-semibold rounded-full
                bg-green-500 text-white">
                ACTIVE
              </span>
            ) : (
              <p className="text-[22px] font-semibold text-[#1b2b44]">{value}</p>
            )}
          </div>
        ))}
      </div>

      {/* ===== MAIN STRIP ===== */}
      <div className="relative rounded-2xl bg-white shadow overflow-hidden mb-10">

        {/* BACKGROUND STRIP IMAGE */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/strip-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* CONTENT */}
        <div className="relative px-4 sm:px-6 lg:px-10 py-14">

          {/* GRID */}
          <div className="relative grid grid-cols-1 lg:grid-cols-3 items-start gap-6">

            {/* ===== ALPHA CARD ===== */}
            <div className="relative z-10 lg:translate-y-[-60px]">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                {/* HEADER (CURVED + IMAGE) */}
                <div
                  className="h-14 flex items-center justify-center text-white font-semibold"
                  style={{
                    backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20211031/pngtree-abstract-bg-image_914283.png')",
                    backgroundSize: "cover",
                  }}
                >
                  GBK Builder Alpha
                </div>

                {/* BODY */}
                <div className="p-4 text-center">
                  <p className="text-xs text-gray-500">Team Volume</p>
                  <div className="mt-2 py-2 rounded-md bg-[#1e64c8] text-white font-semibold">
                    1,000 GBK
                  </div>
                </div>
              </div>
            </div>

            {/* ===== MATCHED VOLUME (OVERLAP CENTER) ===== */}
            <div className="relative z-20 flex justify-center lg:translate-y-[-20px]">
              <div
                className="w-full max-w-xl rounded-2xl text-center text-white shadow-2xl border border-white"
                style={{
                  backgroundImage: "url('https://images.pond5.com/4k-3d-sci-fi-background-footage-247510963_iconl.jpeg')",
                  backgroundSize: "cover",
                }}
              >
                <div className="py-6">
                  <p className="text-sm opacity-90">Matched Volume</p>
                  <p className="text-4xl font-bold">
                    800 <span className="text-lg font-medium">GBK</span>
                  </p>
                </div>
              </div>
            </div>

            {/* ===== BETA CARD ===== */}
            <div className="relative z-10 lg:translate-y-[-60px]">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                {/* HEADER (CURVED + IMAGE) */}
                <div
                  className="h-14 flex items-center justify-center text-white font-semibold"
                  style={{
                    backgroundImage: "url('https://www.actualidadhardware.com/wp-content/uploads/2013/11/background.jpg')",
                    backgroundSize: "cover",
                  }}
                >
                  GBK Builder Beta
                </div>

                {/* BODY */}
                <div className="p-4 text-center">
                  <p className="text-xs text-gray-500">Team Volume</p>
                  <div className="mt-2 py-2 rounded-md bg-[#3fa96b] text-white font-semibold">
                    800 GBK
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ===== BOTTOM STATS ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          ["Today's Matching Bonus", "80 GBK"],
          ["Total Matching Earned", "3,600 GBK"],
          ["Carry Forward Volume", "200 GBK"],
          ["Carry Forward Volume", "200 GBK"],
          ["Matching Bonus", "10%"],
        ].map(([label, value], i) => (
          <div key={i} className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-lg font-semibold text-[#1b2b44]">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
