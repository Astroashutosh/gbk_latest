import { useEffect, useState } from "react";
import { ethers } from "ethers";
import DataTable from "../../components/DataTable";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";

export default function SelfStakingHistory() {
    const [title] = useState("Self Staking History");
   
    const [stakingHistory, setStakingHistory] = useState([]);
    const walletAddress = useSelector(state => state.user.walletAddress);
    const contractAddress = useSelector(state => state.user.contractAddress);
    useEffect(() => {
        const fetchTransactions = async () => {
            if (!walletAddress || !window.ethereum || !contractAddress) return;

            const provider = new ethers.BrowserProvider(window.ethereum);
            const contract = new ethers.Contract(contractAddress, contractAbi, provider);

            try {
                const userExists = await contract.isUserExists(walletAddress);
                if (!userExists) {
                    setStakingHistory([]);
                    return;
                }

                const result = await contract.getUserROITransactions(walletAddress);

                const raw = result[1];

                let txs = [];

                if (!raw) {
                txs = [];
                }
                // single ROITXN (ethers returns struct directly)
                else if (typeof raw[0] === "bigint") {
                txs = [raw];
                }
                // ROITXN[] (ethers Result → real array)
                else {
                txs = raw.toArray();
                }


                if (!txs.length) {
                    setStakingHistory([]);
                    return;
                }

                const formattedTxs = txs
                .map((tx, i) => {
                    const stakeid = tx[0];
                    const stakeamount = tx[1];
                    const roiamount = tx[2];
                    const timestamp = tx[3];

                    return {
                    id: i + 1,
                    swap_id: stakeid.toString(),
                    datetime: new Date(Number(timestamp) * 1000).toLocaleString(),
                    swap_amount: `GBK ${Number(
                        ethers.formatUnits(stakeamount, 8)
                    ).toFixed(2)}`,
                    self_staking_amount: `GBK ${Number(
                        ethers.formatUnits(roiamount, 8)
                    ).toFixed(2)}`
                    };
                })
                .sort((a, b) => new Date(b.datetime) - new Date(a.datetime));

                setStakingHistory(formattedTxs);



                

            } catch (err) {
                console.error("Error fetching self staking transactions:", err);
                setStakingHistory([]);
            }
        };

        fetchTransactions();
    }, [walletAddress, contractAddress]);        

    return (
        <DataTable
            title={title}
            columns={[
                "S.No",
                "Date / Time",
                "Swap Id",
                "Swap Amount",
                "Self Staking Amount",
            ]}
            data={stakingHistory}
            renderRow={(item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                    {/* S.No */}
                    <td className="py-3 px-2 font-medium">
                        {index + 1}
                    </td>

                    {/* Date / Time */}
                    <td className="py-3 px-2">
                        {item.datetime}
                    </td>

                    {/* Swap Id */}
                    <td className="py-3 px-2 font-medium">
                        {item.swap_id}
                    </td>

                    {/* Swap Amount */}
                    <td className="py-3 px-2 font-semibold">
                        {item.swap_amount}
                    </td>

                    {/* Self Staking Amount */}
                    <td className="py-3 px-2 font-semibold text-green-600">
                        {item.self_staking_amount}
                    </td>
                </tr>
            )}
        />
    );
}
