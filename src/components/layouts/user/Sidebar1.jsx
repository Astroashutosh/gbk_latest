import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router"; // ✅ react-router-dom
import { FiMenu, FiSettings, FiLogOut, FiX } from "react-icons/fi";
import { HiOutlineViewGrid } from "react-icons/hi";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaRegListAlt, FaUsers } from "react-icons/fa";
import { MdOutlineCurrencyExchange } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { BiSupport } from "react-icons/bi";
import useAuthStore from "../../../store/authStore"; // ✅ Zustand store

export default function Sidebar({ onCollapse, isMobileOpen, setIsMobileOpen }) {
    const [collapsed, setCollapsed] = useState(false);
    const [openMenu, setOpenMenu] = useState("");
    const navigate = useNavigate();
    const logoutStore = useAuthStore((state) => state.logout);

    const handleToggle = () => {
        setCollapsed(!collapsed);
        onCollapse(!collapsed);
    };

    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? "" : menu);
    };

    const handleLogout = () => {
        logoutStore();      // ✅ clear Zustand auth store
        navigate("/");      // ✅ redirect to login
    };

    return (
        <>
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-white md:hidden z-30"
                    onClick={() => setIsMobileOpen(false)}
                ></div>
            )}

            <div
                className={`
               bg-gradient-to-r from-[#1b4f9c] via-[#2c78c4] to-[#3a8bd3] shadow-xl h-screen fixed top-0 transition-all duration-300 z-40
                    ${collapsed ? "w-20" : "w-72"}
                    ${isMobileOpen ? "left-0" : "-left-80"}
                    md:left-0
                `}
            >
                <div className="bg-gradient-to-r from-[#1b4f9c] via-[#2c78c4] to-[#3a8bd3] p-5 flex items-center justify-between">
                    {!collapsed && <img src="https://png.pngtree.com/png-clipart/20190611/original/pngtree-wolf-logo-png-image_2306634.jpg" alt="logo" className="w-14 h-14" />}
                    <FiX
                        size={26}
                        className="!text-white !cursor-pointer md:hidden"
                        onClick={() => setIsMobileOpen(false)}
                    />
                    <FiMenu
                        size={26}
                        className="!text-white !cursor-pointer hidden md:block"
                        onClick={handleToggle}
                    />
                </div>

                {/* {!collapsed && (
                    <p className="!text-xs !text-white !font-semibold px-5 mt-2 !tracking-wide">
                        MAIN MENU
                    </p>
                )} */}

                <div className="space-y-1">
                    <MenuLink to="/dashboard" icon={<HiOutlineViewGrid size={20} />} label="Dashboard" collapsed={collapsed} />

                    <MenuDropdown
                        icon={<FiSettings size={20} />}
                        label="Setting"
                        menu="setting"
                        collapsed={collapsed}
                        openMenu={openMenu}
                        toggleMenu={toggleMenu}
                        items={[
                            { label: "Profile", to: "/profile" },
                            { label: "Change Password", to: "/changePassword" },
                            { label: "Wallet Address", to: "/walletAddress" },
                        ]}
                    />

                    <MenuLink to="/package" icon={<MdOutlineProductionQuantityLimits size={22} />} label="Products" collapsed={collapsed} />

                    <MenuDropdown
                        icon={<FaRegListAlt size={20} />}
                        label="Orders"
                        menu="orders"
                        collapsed={collapsed}
                        openMenu={openMenu}
                        toggleMenu={toggleMenu}
                        items={[
                            { label: "Pending Orders", to: "/pendingOrders" },
                            { label: "Completed Orders", to: "/completedOrders" },
                            { label: "Product Orders History", to: "/ordersHistory" },
                        ]}
                    />

                    <MenuDropdown
                        icon={<FaUsers size={20} />}
                        label="Team"
                        menu="team"
                        collapsed={collapsed}
                        openMenu={openMenu}
                        toggleMenu={toggleMenu}
                        items={[
                            { label: "Direct Team", to: "/directTeam" },
                            { label: "Left Team", to: "/leftTeam" },
                            { label: "Right Team", to: "/rightTeam" },

                        ]}
                    />

                    <MenuDropdown
                        icon={<MdOutlineCurrencyExchange size={20} />}
                        label="Withdrawal"
                        menu="withdraw"
                        collapsed={collapsed}
                        openMenu={openMenu}
                        toggleMenu={toggleMenu}
                        items={[
                            { label: "Withdrawal Report", to: "/withdraw/create" },
                            { label: "History", to: "/withdraw/history" },
                        ]}
                    />

                    <MenuDropdown
                        icon={<HiOutlineDocumentReport size={20} />}
                        label="Income Report"
                        menu="income"
                        collapsed={collapsed}
                        openMenu={openMenu}
                        toggleMenu={toggleMenu}
                        items={[
                            { label: "Daily Report", to: "/income/daily" },
                            { label: "Monthly Report", to: "/income/monthly" },
                        ]}
                    />

                    <MenuLink to="/support" icon={<BiSupport size={20} />} label="Support" collapsed={collapsed} />

                    {/* ✅ LOGOUT BUTTON */}
                    <MenuLink
                        icon={<FiLogOut size={20} />}
                        label="Logout"
                        collapsed={collapsed}
                        logout={true}
                        onClick={handleLogout}
                    />

                </div>
            </div>
        </>
    );
}

// function MenuLink({ to, icon, label, collapsed, logout, onClick }) {
//     return (
//         <NavLink
//             to={to}
//             onClick={onClick} // ✅ handle logout click
//             className={({ isActive }) =>
//                 `flex items-center px-5 py-3 !border-l-4 transition !cursor-pointer 
//                 ${isActive ? "!bg-red-50 !border-blue-700 !text-white" : "!border-transparent !text-white"}
//                 ${logout ? "!text-red-500 !hover:bg-red-50" : ""}`
//             }
//         >
//             <span className="!text-white">{icon}</span>
//             {!collapsed && <span className="ml-3 font-medium">{label}</span>}
//         </NavLink>
//     );
// }

// MenuDropdown unchanged







function MenuLink({ to, icon, label, collapsed, logout, onClick }) {
    if (logout && onClick) {
        return (
            <div
                onClick={onClick}
                className="flex items-center px-5 py-3 cursor-pointer text-red-500 hover:bg-red-50 rounded-md"
            >
                {icon}
                {!collapsed && <span className="ml-3 font-medium">{label}</span>}
            </div>
        );
    }

    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `flex items-center px-5 py-3 !border-l-4 transition cursor-pointer
                ${isActive ? "!bg-red-50 !border-blue-700 !text-white" : "!border-transparent !text-white"}`
            }
        >
            {icon}
            {!collapsed && <span className="ml-3 font-medium">{label}</span>}
        </NavLink>
    );
}









function MenuDropdown({ icon, label, items, collapsed, menu, openMenu, toggleMenu }) {
    return (
        <div className="relative group">
            <div
                onClick={() => toggleMenu(menu)}
                className={`flex items-center justify-between px-5 py-3 !cursor-pointer !border-l-4
                ${openMenu === menu ? "!bg-red-50 !border-blue-700 !text-white" : "!border-transparent !text-white"}`}
            >
                <div className="flex items-center gap-3">
                    <span className="!text-white">{icon}</span>
                    {!collapsed && <span className="font-medium">{label}</span>}
                </div>

                {!collapsed && (
                    <span
                        className={`!text-gray-600 transform transition 
                        ${openMenu === menu ? "rotate-180" : "rotate-0"}`}
                    >
                        ❯
                    </span>
                )}
            </div>

            {!collapsed && openMenu === menu && (
                <div className="ml-10 mt-2 !space-y-2 !text-[14px] !text-gray-600">
                    {items.map((item, index) => (
                        <NavLink key={index} to={item.to} className="block hover:text-blue-600">
                            • {item.label}
                        </NavLink>
                    ))}
                </div>
            )}

            {collapsed && (
                <div className="hidden !group-hover:block absolute left-full top-0 bg-white !shadow-lg p-3 !rounded-lg w-48">
                    {items.map((item, index) => (
                        <NavLink key={index} to={item.to} className="block py-1 !hover:text-blue-600">
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
}
