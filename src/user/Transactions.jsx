import { useEffect, useState } from "react";
import { ethers } from "ethers";
import DataTable from "../components/DataTable";
import { useSelector } from "react-redux";
import contractAbi from "../contractAbi.json";

export default function AllTransactions() {
    const [title] = useState("All Transactions");
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);

    const walletAddress = useSelector((state) => state.user.walletAddress);
    const contractAddress = useSelector((state) => state.user.contractAddress);

    useEffect(() => {
        if (!walletAddress || !contractAddress || !window.ethereum) return;

        const fetchAllTransactions = async () => {
            setLoading(true);

            try {
                const provider = new ethers.BrowserProvider(window.ethereum);
                const contract = new ethers.Contract(contractAddress, contractAbi, provider);

                // Check if user exists
                const userExists = await contract.isUserExists(walletAddress);
                if (!userExists) {
                    setTransactions([]);
                    setLoading(false);
                    return;
                }

                // Fetch all transactions
                const result = await contract.getAllTransactions(walletAddress);
                // If your contract returns an object like { sumEarning, 1: transactionsArray }, adjust as needed
                const txs = result[1] || [];

                if (!txs || txs.length === 0) {
                    setTransactions([]);
                    setLoading(false);
                    return;
                }

                // Format transactions similar to addTransRow
                const formatted = txs.map((tx, index) => {
                    const timestamp = Number(tx.timestamp);
                    const shortAddress = tx.fromAddress;
                    const amount = Number(ethers.formatUnits(tx.packageAmount.toString(), 8));
                    const description = tx.txType ? tx.txType.replace(/([a-z])([A-Z])/g, "$1 $2") : "";

                    return {
                        id: index + 1,
                        txn_id: tx.fromID,
                        address: shortAddress,
                        date: new Date(timestamp * 1000).toLocaleString(),
                        amount: `${amount.toFixed(2)} GBK`,
                        description,
                    };
                });

                setTransactions(formatted);
            } catch (error) {
                console.error("Error fetching transactions:", error);
                setTransactions([]);
            } finally {
                setLoading(false);
            }
        };

        fetchAllTransactions();
    }, [walletAddress, contractAddress]);

    return (
        <DataTable
            title={title}
            columns={[
                "S.No",
                "Id",
                "Address",
                "Date",
                "Amount",
                "Description",
            ]}
            data={transactions}
            renderRow={(item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                    {/* S.No */}
                    <td className="py-3 px-2 font-medium">
                        {index + 1}
                    </td>

                    {/* Id */}
                    <td className="py-3 px-2 font-medium">
                        {item.txn_id}
                    </td>

                    {/* Address */}
                    <td className="py-3 px-2 text-gray-600">
                        {item.address.slice(0, 5)}...{item.address.slice(-4)}
                    </td>

                    {/* Date */}
                    <td className="py-3 px-2">
                        {item.date}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-2 font-semibold">
                        {item.amount}
                    </td>

                    {/* Description */}
                    <td className="py-3 px-2">
                        {item.description}
                    </td>
                </tr>
            )}
        />
    );
}
