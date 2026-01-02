import { useEffect, useState } from "react";
import { ethers } from "ethers"
import DataTable from "../components/DataTable";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../contractAbi.json";

export default function Partners() {
    const [title] = useState("My Direct Partners");
    const [users, setUsers] = useState([]);
    const contractAddress = useSelector(state => state.user.contractAddress);
    const walletAddress = useSelector(state => state.user.walletAddress);

    useEffect(() => {
        const fetchPartners = async () => {
            if (!walletAddress || !window.ethereum || !contractAddress) return;

            const provider = new ethers.BrowserProvider(window.ethereum);
            const contract = new ethers.Contract(contractAddress, contractAbi, provider);

            try {
                const exists = await contract.isUserExists(walletAddress);
                if (!exists) {
                    setUsers([]);
                    return;
                }

                const partnerAddresses = await contract.partners(walletAddress);
                if (partnerAddresses.length === 0) {
                    setUsers([]);
                    return;
                }
                const partnersData = await Promise.all(partnerAddresses.map(async (address, index) => {
                    const partner = await contract.users(address);
                    return {
                        id: index + 1,
                        user_id: partner.referralCode,
                        address: address,
                        total_staked: `GBK ${Number(ethers.formatUnits(partner.totalStaked ?? 0n, 18)).toFixed(2)}`
                    };
                }));

                setUsers(partnersData);
            } catch (err) {
                console.error("Error fetching partners:", err);
            }
        };

        fetchPartners();
    }, [walletAddress, contractAddress]);

    return (
        <DataTable
            title={title}
            columns={[
                "Sr.No",
                "User ID",
                "Address",
                "Total Staked",
            ]}
            data={users}
            renderRow={(user, index) => (
                <tr key={user.id} className=" hover:bg-gray-50">
                    {/* Sr.No */}
                    <td className="py-3 px-2 font-medium">
                        {index + 1}
                    </td>

                    {/* User ID */}
                    <td className="py-3 px-2 font-medium">
                        {user.user_id}
                    </td>

                    {/* Address */}
                    <td className="py-3 px-2 text-gray-600">
                        {user.address.slice(0, 5)}...{user.address.slice(-4)}
                    </td>

                    {/* Total Staked */}
                    <td className="py-3 px-2 font-semibold">
                        {user.total_staked}
                    </td>
                </tr>
            )}
        />
    );
}
