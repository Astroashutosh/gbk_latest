
import { useEffect, useState } from "react";
import useAuthStore from "../../store/authStore";
import useConstStore from "../../store/constStore";
import DataTable from "../../components/DataTable";

export default function DirectTeam() {
    const token = useAuthStore((state) => state.token);
    const baseUrl = useConstStore((state) => state.baseUrl);

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState("");

    useEffect(() => {
        const fetchusers = async () => {
            try {
                const res = await fetch(`${baseUrl}my-levelteams`, {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();
                console.log(data);
                if (res.ok) {
                    setUsers(data.users || []);
                    setTitle(data.page_title);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchusers();
    }, [baseUrl, token]);

    if (loading) {
        return <p className="p-6 text-center">Loading users...</p>;
    }

    return (
        <DataTable
            title={title}
            columns={[
                "#",
                "User ID",
                "Name",
                "Email",
                "Position",
                "Status",
                "Joining Date",

            ]}
            data={users}
            renderRow={(user, index) => (
                <tr
                    key={user.id}
                    className="buser-b hover:bg-gray-50"
                >
                    <td className="py-3 px-2 font-medium">
                        {index + 1}
                    </td>
                    <td className="py-3 px-2 font-medium">
                        {user.username}
                    </td>
                    <td className="py-3 px-2">{user.first_name} {user.last_name}</td>
                    <td className="py-3 px-2">{user.email}</td>
                    <td className="py-3 px-2 font-semibold">
                        <span>
                            {user.position === 'L' ? "Left" : "Right"}
                        </span>
                    </td>

                    <td className="py-3 px-2 capitalize">
                        <span
                            className={
                                user.status === 1
                                    ? "!text-green-600"
                                    : "!text-red-600"
                            }
                        >
                            {user.status === 1 ? "Active" : "Inactive"}
                        </span>
                    </td>

                    <td className="py-3 px-2 text-gray-600">
                        {user.created_at}
                    </td>
                    {/* <td className="py-3 px-2 text-center">📄</td> */}
                </tr>
            )}
        />
    );
}
