import { useState } from "react";
import DataTable from "../../components/DataTable";

export default function DirectTeam() {
  const [activeTab, setActiveTab] = useState("alpha");

  const title = "Alpha / Beta List";

  // 🔹 STATIC DATA
  const alphaUsers = [
    {
      id: 1,
      user_id: "ALPHA001",
      address: "0xA1B2C3D4E5",
      sponsor_id: "SP1001",
      parent_id: "PR2001",
      total_staked: "1,000 GBK",
    },
    {
      id: 2,
      user_id: "ALPHA002",
      address: "0xF6E5D4C3B2",
      sponsor_id: "SP1002",
      parent_id: "PR2001",
      total_staked: "750 GBK",
    },
  ];

  const betaUsers = [
    {
      id: 1,
      user_id: "BETA001",
      address: "0x9988AABBCC",
      sponsor_id: "SP3001",
      parent_id: "PR4001",
      total_staked: "500 GBK",
    },
    {
      id: 2,
      user_id: "BETA002",
      address: "0x7766DDEEFF",
      sponsor_id: "SP3002",
      parent_id: "PR4001",
      total_staked: "300 GBK",
    },
  ];

  const users = activeTab === "alpha" ? alphaUsers : betaUsers;

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex items-center justify-end mb-4">
        {/* <h2 className="text-black text-lg font-semibold border-b border-white/20 pb-1">
          {title}
        </h2> */}

        {/* TOGGLE */}
        <div className="flex bg-gray-300 rounded-md overflow-hidden border border-white/20">
          <button
            onClick={() => setActiveTab("alpha")}
            className={`px-4 py-1 text-sm font-medium transition
              ${activeTab === "alpha"
                ? "bg-blue-600 text-black"
                : "text-black/70 hover:text-black"
              }`}
          >
            Alpha
          </button>

          <button
            onClick={() => setActiveTab("beta")}
            className={`px-4 py-1 text-sm font-medium transition
              ${activeTab === "beta"
                ? "bg-blue-600 text-black"
                : "text-black/70 hover:text-black"
              }`}
          >
            Beta
          </button>
        </div>
      </div>

      {/* TABLE */}
      <DataTable
        title={title}

        columns={[
          "S.No",
          "User Id",
          "Address",
          "Sponsor Id",
          "Parent Id",
          "Total Staked",
        ]}
        data={users}
        renderRow={(user, index) => (
          <tr
            key={user.id}
            className="border-b border-white/10 hover:bg-white/5"
          >
            <td className="py-3 px-2 text-black">{index + 1}</td>

            <td className="py-3 px-2 text-black font-medium">
              {user.user_id}
            </td>

            <td className="py-3 px-2 text-black/80">
              {user.address}
            </td>

            <td className="py-3 px-2 text-black/80">
              {user.sponsor_id}
            </td>

            <td className="py-3 px-2 text-black/80">
              {user.parent_id}
            </td>

            <td className="py-3 px-2 text-black font-semibold">
              {user.total_staked}
            </td>
          </tr>
        )}
      />
    </div>
  );
}











// import { useEffect, useState } from "react";
// import useAuthStore from "../store/authStore";
// import useConstStore from "../store/constStore";
// import DataTable from "../components/DataTable";

// export default function BusinessView() {
//     const token = useAuthStore((state) => state.token);
//     const baseUrl = useConstStore((state) => state.baseUrl);

//     const [activeTab, setActiveTab] = useState("alpha"); // alpha | beta
//     const [alphaUsers, setAlphaUsers] = useState([]);
//     const [betaUsers, setBetaUsers] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const title = "Alpha / Beta List";

//     useEffect(() => {
//         const fetchUsers = async () => {
//             try {
//                 const res = await fetch(`${baseUrl}my-levelteams`, {
//                     headers: {
//                         Accept: "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                 });

//                 const data = await res.json();

//                 if (res.ok) {
//                     // 🔹 Assume API gives type = alpha | beta
//                     setAlphaUsers(data.alpha || []);
//                     setBetaUsers(data.beta || []);
//                 }
//             } catch (err) {
//                 console.error(err);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchUsers();
//     }, [baseUrl, token]);

//     const users = activeTab === "alpha" ? alphaUsers : betaUsers;

//     if (loading) {
//         return <p className="p-6 text-center text-white">Loading...</p>;
//     }

//     return (
//         <div className="p-6">
//             {/* HEADER */}
//             <div className="flex items-center justify-between mb-4">
//                 {/* <h2 className="text-white text-lg font-semibold border-b border-white/20 pb-1">
//                     {title}
//                 </h2> */}

//                 {/* TOGGLE */}
//                 <div className="flex bg-white/10 rounded-md overflow-hidden border border-white/20">
//                     <button
//                         onClick={() => setActiveTab("alpha")}
//                         className={`px-4 py-1 text-sm font-medium transition
//               ${activeTab === "alpha"
//                                 ? "bg-blue-600 text-white"
//                                 : "text-white/70 hover:text-white"}`}
//                     >
//                         Alpha
//                     </button>
//                     <button
//                         onClick={() => setActiveTab("beta")}
//                         className={`px-4 py-1 text-sm font-medium transition
//               ${activeTab === "beta"
//                                 ? "bg-blue-600 text-white"
//                                 : "text-white/70 hover:text-white"}`}
//                     >
//                         Beta
//                     </button>
//                 </div>
//             </div>

//             {/* TABLE */}
//             <DataTable
//              title={title}
//                 columns={[
//                     "S.No",
//                     "User Id",
//                     "Address",
//                     "Sponsor Id",
//                     "Parent Id",
//                     "Total Staked",
//                 ]}
//                 data={users}
//                 renderRow={(user, index) => (
//                     <tr key={user.id} className="border-b border-white/10 hover:bg-white/5">
//                         <td className="py-3 px-2 text-white">{index + 1}</td>

//                         <td className="py-3 px-2 text-white font-medium">
//                             {user.user_id}
//                         </td>

//                         <td className="py-3 px-2 text-white/80">
//                             {user.address}
//                         </td>

//                         <td className="py-3 px-2 text-white/80">
//                             {user.sponsor_id}
//                         </td>

//                         <td className="py-3 px-2 text-white/80">
//                             {user.parent_id}
//                         </td>

//                         <td className="py-3 px-2 text-white font-semibold">
//                             {user.total_staked}
//                         </td>
//                     </tr>
//                 )}
//             />
//         </div>
//     );
// }
