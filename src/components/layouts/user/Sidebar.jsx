import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { FiMenu, FiLogOut, FiX } from "react-icons/fi";
import { HiOutlineViewGrid, HiOutlineDocumentReport } from "react-icons/hi";
import { MdOutlineProductionQuantityLimits, MdOutlineCurrencyExchange } from "react-icons/md";
import { FaRegListAlt, FaUsers } from "react-icons/fa";
import useAuthStore from "../../../store/authStore";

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
    logoutStore();
    setIsMobileOpen(false);
    navigate("/");
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          bg-white shadow-xl h-screen fixed top-0 z-40 transition-all duration-300
          ${collapsed ? "w-20" : "w-72"}
          ${isMobileOpen ? "left-0" : "-left-80"}
          md:left-0
          flex flex-col
        `}
      >
        {/* HEADER (FIXED) */}
        <div className="bg-gradient-to-b from-blue-100 to-white p-5 flex items-center justify-between shrink-0">
          {!collapsed && <img src="/logo/logo.webp" alt="logo" className="w-14 h-14" />}

          <FiX
            size={26}
            className="text-blue-900 cursor-pointer md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />

          <FiMenu
            size={26}
            className="text-blue-900 cursor-pointer hidden md:block"
            onClick={handleToggle}
          />
        </div>

        {/* ===== SCROLLABLE MENU AREA ===== */}
        <div className="flex-1 overflow-y-auto space-y-1 pb-10">
          <MenuLink to="/dashboard" icon={<HiOutlineViewGrid size={20} />} label="Dashboard" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/partners" icon={<FaUsers size={20} />} label="Partners" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/swap" icon={<MdOutlineCurrencyExchange size={20} />} label="Swap" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/swapHistory" icon={<FaRegListAlt size={20} />} label="Swap History" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/teamBusinessView" icon={<HiOutlineDocumentReport size={20} />} label="Team Business View" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/personalBusinessView" icon={<HiOutlineDocumentReport size={20} />} label="Personal Business View" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/withdraw" icon={<MdOutlineCurrencyExchange size={20} />} label="Withdraw" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/withdrawHistory" icon={<FaRegListAlt size={20} />} label="Withdraw History" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuDropdown
            icon={<MdOutlineProductionQuantityLimits size={20} />}
            label="Bonus"
            menu="bonus"
            collapsed={collapsed}
            openMenu={openMenu}
            toggleMenu={toggleMenu}
            setIsMobileOpen={setIsMobileOpen}
            items={[
              { label: "Matching Bonus", to: "/matchingBonus" },
              { label: "Self Staking Bonus", to: "/selfStaking" },
            ]}
          />

          <MenuLink to="/transactions" icon={<FaRegListAlt size={20} />} label="All Transactions" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink to="/marketplace" icon={<MdOutlineProductionQuantityLimits size={20} />} label="Market Place" collapsed={collapsed} setIsMobileOpen={setIsMobileOpen} />

          <MenuLink
            icon={<FiLogOut size={20} />}
            label="Logout"
            collapsed={collapsed}
            logout
            onClick={handleLogout}
            setIsMobileOpen={setIsMobileOpen}
          />
        </div>
      </div>
    </>
  );
}

/* ================= MENU LINK ================= */

function MenuLink({ to, icon, label, collapsed, logout, onClick, setIsMobileOpen }) {
  if (logout) {
    return (
      <div
        onClick={onClick}
        className="flex items-center px-5 py-3 cursor-pointer text-red-500 hover:bg-red-50"
      >
        {icon}
        {!collapsed && <span className="ml-3 font-medium">{label}</span>}
      </div>
    );
  }

  return (
    <NavLink
      to={to}
      onClick={() => setIsMobileOpen(false)}
      className={({ isActive }) =>
        `flex items-center px-5 py-3 border-l-4 transition
        ${isActive ? "bg-red-50 border-blue-700 text-blue-700" : "border-transparent text-blue-700"}`
      }
    >
      {icon}
      {!collapsed && <span className="ml-3 font-medium">{label}</span>}
    </NavLink>
  );
}

/* ================= DROPDOWN ================= */

function MenuDropdown({ icon, label, items, collapsed, menu, openMenu, toggleMenu, setIsMobileOpen }) {
  return (
    <div className="relative group">
      <div
        onClick={() => toggleMenu(menu)}
        className={`flex items-center justify-between px-5 py-3 cursor-pointer border-l-4
        ${openMenu === menu ? "bg-red-50 border-blue-700" : "border-transparent text-blue-700"}`}
      >
        <div className="flex items-center gap-3">
          {icon}
          {!collapsed && <span className="font-medium">{label}</span>}
        </div>

        {!collapsed && <span className={`transition ${openMenu === menu ? "rotate-180" : ""}`}>❯</span>}
      </div>

      {!collapsed && openMenu === menu && (
        <div className="ml-10 mt-2 space-y-2 text-sm text-gray-600">
          {items.map((item, i) => (
            <NavLink key={i} to={item.to} onClick={() => setIsMobileOpen(false)} className="block hover:text-blue-600">
              • {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {collapsed && (
        <div className="hidden group-hover:block absolute left-full top-0 bg-white shadow-lg p-3 rounded-lg w-48">
          {items.map((item, i) => (
            <NavLink key={i} to={item.to} onClick={() => setIsMobileOpen(false)} className="block py-1 hover:text-blue-600">
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
