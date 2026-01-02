import { useEffect, useState } from "react";
import { ethers } from "ethers";
import DataTable from "../../components/DataTable";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";
const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export default function PersonalBusinessView() {
    const [activeTab, setActiveTab] = useState("alpha");

    const title = "Personal Alpha / Beta List";
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

  const walletAddress = useSelector((state) => state.user.walletAddress);
  const contractAddress = useSelector((state) => state.user.contractAddress);

  useEffect(() => {
    if (!walletAddress || !contractAddress || !window.ethereum) return;

    const fetchUsers = async () => {
      setLoading(true);

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(contractAddress, contractAbi, provider);

        // Root user details
        const rootDetails = await contract.user_details(walletAddress);
        const startAddress = activeTab === "alpha" ? rootDetails.left : rootDetails.right;

        if (!startAddress || startAddress === ZERO_ADDRESS) {
          setUsers([]);
          setLoading(false);
          return;
        }

        // BFS-like queue traversal
        const queue = [startAddress];
        const personalUsers = [];
        let index = 0;

        while (queue.length > 0) {
          const userAddress = queue.shift();
          const user = await contract.users(userAddress);
          const details = await contract.user_details(userAddress);

          // ✅ Only include users whose referrer is current wallet
          if (user.referrer.toLowerCase() === walletAddress.toLowerCase()) {
            personalUsers.push({
              id: ++index,
              user_id: user.referralCode,
              address: userAddress,
              sponsor_id: user.referrer, // Can also fetch referralCode if needed
              parent_id: user.upline,    // Can also fetch referralCode if needed
              total_staked: `GBK ${Number(ethers.formatUnits(user.totalStaked, 18)).toFixed(2)}`,
            });
          }

          // Add left and right children to queue for traversal
          if (details.left && details.left !== ZERO_ADDRESS) queue.push(details.left);
          if (details.right && details.right !== ZERO_ADDRESS) queue.push(details.right);
        }

        setUsers(personalUsers);
      } catch (err) {
        console.error(err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [activeTab, walletAddress, contractAddress]);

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
                            {user.address.slice(0, 5)}...{user.address.slice(-4)}
                        </td>

                        <td className="py-3 px-2 text-black/80">
                            {user.sponsor_id.slice(0, 5)}...{user.sponsor_id.slice(-4)}
                        </td>

                        <td className="py-3 px-2 text-black/80">
                            {user.parent_id.slice(0, 5)}...{user.parent_id.slice(-4)}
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




