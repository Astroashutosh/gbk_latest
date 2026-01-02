import React, { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { setConnection, setAddress, setReferrer } from "../../../redux/slice/userDetails";
import { useNavigate } from "react-router";

export default function Header({ setIsMobileOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const address = useSelector((state) => state.user.walletAddress);
  const isConnected = useSelector((state) => state.user.isConnected);

  const formatAddress = (addr) => {
    if (!addr) return "";
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  const handleLogout = () => {
    dispatch(setAddress(null));
    dispatch(setConnection(false));
    dispatch(setReferrer(""));
    navigate("/login");
    sessionStorage.clear();
  };

  return (
    <header
      className="w-full min-h-[72px] px-4 sm:px-6 lg:px-8
      flex items-center justify-between
      bg-gradient-to-r from-[#1b4f9c] via-[#2c78c4] to-[#3a8bd3]"
    >
      {/* ===== LEFT SIDE ===== */}
      <div className="flex items-center gap-3">
        <FiMenu
          size={28}
          className="sm:hidden cursor-pointer text-white"
          onClick={() => setIsMobileOpen(true)}
        />

        <span className="text-white text-[16px] sm:text-[20px] lg:text-[22px] font-bold whitespace-nowrap">
          GBK Utility Builder
        </span>
      </div>

      {/* ===== RIGHT SIDE ===== */}
      <div className="flex items-center gap-3">
        {isConnected ? (
          <button
            className="px-4 py-2 rounded-lg text-white font-semibold text-[10px] sm:text-[12px]
            bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]
            shadow-md hover:opacity-90 transition"
          >
            {formatAddress(address)}
          </button>
        ) : (
          <button
            className="px-4 py-2 rounded-lg text-white font-semibold text-[10px] sm:text-[12px]
            bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]
            shadow-md hover:opacity-90 transition"
          >
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
}
