import { useEffect, useState } from "react";
import useAuthStore from "../../store/authStore";
import useConstStore from "../../store/constStore";
import DataTable from "../../components/DataTable";

export default function WithdrawalHistory() {
    const token = useAuthStore((state) => state.token);
    const baseUrl = useConstStore((state) => state.baseUrl);

    const [withdrawals, setWithdrawals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState("Withdrawal History");

    useEffect(() => {
        const fetchWithdrawals = async () => {
            try {
                const res = await fetch(`${baseUrl}withdrawal-report`, {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();
                console.log(data);

                if (res.ok) {
                    setWithdrawals(data.withdrawal || []);
                    setTitle(data.page_title || "Withdrawal History");
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchWithdrawals();
    }, [baseUrl, token]);

    if (loading) {
        return <p className="p-6 text-center">Loading withdrawal history...</p>;
    }

    return (
        <DataTable
            title={title}
            columns={[
                "Transaction Id",
                "Amount",
                "Fee (-)",
                "Gross (+)",
                "Bank / Wallet Details",
                "Currency",
                "Date",
                "Status",
                "Remarks",
            ]}
            data={withdrawals}
            renderRow={(item) => (
                <tr key={item.transaction_id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium">
                        {item.withdraw_id}
                    </td>

                    <td className="py-3 px-2">
                        ₹{item.amount}
                    </td>

                    <td className="py-3 px-2">
                        ₹{item.fee}
                    </td>

                    <td className="py-3 px-2">
                        ₹{item.gross_amount}
                    </td>

                    <td className="py-3 px-2 text-sm">
                        {item.bank_details}
                    </td>

                    <td className="py-3 px-2">
                        {item.currency}
                    </td>

                    <td className="py-3 px-2 text-gray-600">
                        {item.created_at}
                    </td>

                    <td className="py-3 px-2">
                        <span
                            className={
                                item.status === "Cancelled"
                                    ? "text-red-600"
                                    : "text-green-600"
                            }
                        >
                            {item.status}
                        </span>
                    </td>

                    <td className="py-3 px-2 text-gray-500">
                        {item.remarks || "-"}
                    </td>
                </tr>
            )}
        />
    );
}
