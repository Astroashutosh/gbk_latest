import { useEffect, useState } from "react";
import { ethers } from "ethers";
import DataTable from "../../components/DataTable";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";

export default function MatchingIncomeTransactions() {
    const [title] = useState("Matching Income Transactions");

    const [transactions, setTransactions] = useState([]);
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
                    setTransactions([]);
                    return;
                }

                // Fetch transactions of type 'MatchingIncome'
                const txType = "MatchingIncome";
                const result = await contract.getTransactionLogByType(walletAddress, txType);
                const sumEarning = Number(ethers.formatUnits(result[0] ?? 0n, 8));
                const txs = result[1] || [];
                console.log(txs);
                if (txs.length === 0) {
                    setTransactions([]);
                    return;
                }

                const formattedTxs = Object.values(txs)
                .sort((a, b) => Number(b.timestamp ?? 0n) - Number(a.timestamp ?? 0n)) // descending
                .map((tx, i) => ({
                    id: i + 1,
                    txn_id: tx.fromID ?? i + 1,
                    address: tx.fromAddress,
                    date: new Date(Number(tx.timestamp ?? 0n) * 1000).toLocaleDateString(),
                    income: `GBK ${Number(ethers.formatUnits(tx.packageAmount ?? 0n, 8)).toFixed(2)}`
                }));

                setTransactions(formattedTxs);

            } catch (err) {
                console.error("Error fetching matching income transactions:", err);
            }
        };

        fetchTransactions();
    }, [walletAddress, contractAddress]);

    return (
        <DataTable
            title={title}
            columns={[
                "S.No",
                "Id",
                "Address",
                "Date",
                "Income",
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

                    {/* Income */}
                    <td className="py-3 px-2 font-semibold text-green-600">
                        {item.income}
                    </td>
                </tr>
            )}
        />
    );
}
