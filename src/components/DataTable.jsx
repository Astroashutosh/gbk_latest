import { useState } from "react";

export default function DataTable({
    title,
    columns,
    data,
    renderRow,
}) {
    const [search, setSearch] = useState("");
    const [entries, setEntries] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // 🔍 Search
    const filteredData = data.filter((item) =>
        JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
    );

    // 📄 Pagination
    const totalPages = Math.ceil(filteredData.length / entries);
    const startIndex = (currentPage - 1) * entries;
    const paginatedData = filteredData.slice(
        startIndex,
        startIndex + entries
    );

    return (
        <>
            <div className="bg-white shadow-sm rounded-lg px-6 py-4 mb-8">
                <p className="!text-blue-900 !font-semibold !font-medium">
                    {title}
                    {/* <span className="!text-blue-900 !font-semibold ml-2"></span> */}
                </p>
            </div>

           <div className="bg-white rounded-lg shadow p-6">
    
    {/* HEADER ROW */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        
        {/* TITLE */}
        <h2 className="!text-lg !font-semibold">
            {title}
        </h2>

        {/* RIGHT CONTROLS */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">

            {/* SHOW ENTRIES */}
            <div className="flex items-center gap-2">
                <span>Show</span>
                <select
                    value={entries}
                    onChange={(e) => {
                        setEntries(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="border rounded px-2 py-1"
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </select>
                <span>entries</span>
            </div>

            SEARCH 
            <div className="flex items-center gap-2">
                <span>Search:</span>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="border rounded px-2 py-1"
                />
            </div>
        </div>
    </div>

    <hr />

    {/* TABLE */}
    <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
            <thead className="border-b">
                <tr>
                    {columns.map((col, i) => (
                        <th key={i} className="py-3 px-2 text-left">
                            {col}
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {paginatedData.length === 0 && (
                    <tr>
                        <td
                            colSpan={columns.length}
                            className="text-center py-6 text-gray-500"
                        >
                            No records found
                        </td>
                    </tr>
                )}

                {paginatedData.map(renderRow)}
            </tbody>
        </table>
    </div>

    {/* PAGINATION */}
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-4 text-sm">
        <span>
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + entries, filteredData.length)} of{" "}
            {filteredData.length} entries
        </span>

        <div className="flex gap-2">
            <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="border px-3 py-1 rounded disabled:opacity-50"
            >
                Previous
            </button>

            <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="border px-3 py-1 rounded disabled:opacity-50"
            >
                Next
            </button>
        </div>
    </div>
</div>

        </>
    );
}
