import { useEffect, useState } from "react";
import { ethers } from "ethers";
import DataTable from "../../components/DataTable";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";

export default function SwapHistory() {
    const [title] = useState("Swap History");
    const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(false);

  const walletAddress = useSelector((state) => state.user.walletAddress);
  const contractAddress = useSelector((state) => state.user.contractAddress);

  useEffect(() => {
    if (!walletAddress || !contractAddress || !window.ethereum) return;

    const fetchSwapHistory = async () => {
      setLoading(true);

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(contractAddress, contractAbi, provider);

        // Check if user exists
        const userExists = await contract.isUserExists(walletAddress);
        if (!userExists) {
          setSwaps([]);
          setLoading(false);
          return;
        }

        // Fetch user's staking transactions
        const transactions = await contract.getUserStakingTransactions(walletAddress);
        if (!transactions || transactions.length === 0) {
          setSwaps([]);
          setLoading(false);
          return;
        }

        // Format transactions like getStakingRow
        // Format transactions like getStakingRow
        const formatted = [...transactions] // copy the array first
        .sort((a, b) => Number(b.timestamp) - Number(a.timestamp)) // sort descending
        .map((tx, index) => {
            const timestamp = Number(tx.timestamp);
            const amount = Number(ethers.formatUnits(tx.amount.toString(), 18));
            const totalRoi = Number(ethers.formatUnits(tx.totalRoi.toString(), 18));
            const capitalReturn = Number(tx.capitalReturn) === 0 ? "No" : "Yes";

            return {
            id: index + 1,
            datetime: new Date(timestamp * 1000).toLocaleString(),
            amount: `GBK ${amount.toFixed(2)}`,
            total_roi: `GBK ${totalRoi.toFixed(2)}`,
            days: Number(tx.noOfdays),
            capital_return: capitalReturn,
            };
        });


        setSwaps(formatted);
      } catch (error) {
        console.error("Error fetching swap history:", error);
        setSwaps([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSwapHistory();
  }, [walletAddress, contractAddress]);
    

    return (
        <DataTable
            title={title}
            columns={[
                "S.No",
                "Date / Time",
                "Amount",
                "Total ROI",
                "No. of Days",
                "Capital Return",
            ]}
            data={swaps}
            renderRow={(item, index) => (
                <tr
                    key={item.id}
                    className="border-b border-white/10 hover:bg-white/5"
                >
                    {/* S.No */}
                    <td className="py-3 px-2 text-black">
                        {index + 1}
                    </td>

                    {/* Date / Time */}
                    <td className="py-3 px-2 text-black/80">
                        {item.datetime}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-2 text-black font-semibold">
                        {item.amount}
                    </td>

                    {/* Total ROI */}
                    <td className="py-3 px-2 text-green-400 font-semibold">
                        {item.total_roi}
                    </td>

                    {/* No. of Days */}
                    <td className="py-3 px-2 text-black/80">
                        {item.days}
                    </td>

                    {/* Capital Return */}
                    <td className="py-3 px-2">
                        <span
                            className={`font-semibold ${
                                item.capital_return === "Yes"
                                    ? "text-green-400"
                                    : "text-yellow-400"
                            }`}
                        >
                            {item.capital_return}
                        </span>
                    </td>
                </tr>
            )}
        />
    );
}
