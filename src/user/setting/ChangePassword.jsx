import React, { useEffect, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import useAuthStore from "../../store/authStore";
import useConstStore from "../../store/constStore";

export default function ChangePassword() {
    const token = useAuthStore((state) => state.token);
    const baseUrl = useConstStore((state) => state.baseUrl);

    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    /* =====================================================
       1️⃣ PAGE LOAD API (GET / change-password)
    ===================================================== */
    useEffect(() => {
        const fetchChangePasswordPage = async () => {
            try {
                const res = await fetch(`${baseUrl}change-password`, {
                    method: "GET",
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();
                // console.log("Change Password Page API ✅", data);
            } catch (error) {
                console.error("Change Password Page API Error ❌", error);
            }
        };

        fetchChangePasswordPage();
    }, [baseUrl, token]);

    /* =====================================================
       2️⃣ UPDATE PASSWORD API (POST)
    ===================================================== */
  const handleUpdatePassword = async () => {

    if (!oldPassword || !newPassword || !confirmPassword) {
        alert("All fields are required");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("New password and confirm password do not match");
        return;
    }

    try {
        const res = await fetch(`${baseUrl}update-passwords`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                old_password: oldPassword.trim(),
                password: newPassword.trim(),
                password_confirmation: confirmPassword.trim(),
            }),
        });

        const data = await res.json();

        console.log("Update Password API Response 🔍", data);

        // 🔴 IMPORTANT CHECK
        if (!res.ok || data.success === false) {
            alert(data.message || "Old password does not match");
            return;
        }

        // ✅ ONLY HERE SUCCESS
        alert("🎉 Password updated successfully");

        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");

    } catch (error) {
        console.error("Change Password Error ❌", error);
    }
};

    return (
        <div className="p-6">
            {/* Breadcrumb */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                <h2 className="!text-lg !font-bold flex gap-2">
                    <span className="!text-blue-900 pe-2">Change Password</span>
                    <span className="!text-gray-400"> / Settings</span>
                </h2>
            </div>

            <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md border">
                <div className="p-6 border-b">
                    <h2 className="!text-xl !font-semibold">Change Password</h2>
                </div>

                <div className="p-6">
                    {/* OLD */}
                    <label className="!text-gray-500 block mb-1">
                        Old Password <span className="!text-red-500">*</span>
                    </label>
                    <div className="relative mb-5">
                        <input
                            type={showOld ? "text" : "password"}
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            placeholder="Enter old password"
                            className="w-full border rounded-lg px-4 py-3"
                        />
                        <button
                            type="button"
                            onClick={() => setShowOld(!showOld)}
                            className="absolute right-2 top-2 !bg-gray-300 p-2 rounded"
                        >
                            {showOld ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>

                    {/* NEW */}
                    <label className="!text-gray-500 block mb-1">
                        New Password <span className="!text-red-500">*</span>
                    </label>
                    <div className="relative mb-5">
                        <input
                            type={showNew ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="w-full border rounded-lg px-4 py-3"
                        />
                        <button
                            type="button"
                            onClick={() => setShowNew(!showNew)}
                            className="absolute right-2 top-2 !bg-gray-300 p-2 rounded"
                        >
                            {showNew ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>

                    {/* CONFIRM */}
                    <label className="!text-gray-500 block mb-1">
                        Confirm New Password <span className="!text-red-500">*</span>
                    </label>
                    <div className="relative mb-5">
                        <input
                            type={showConfirm ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            className="w-full border rounded-lg px-4 py-3"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-2 top-2 !bg-gray-300 p-2 rounded"
                        >
                            {showConfirm ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>

                    {/* BUTTON */}
                    <div className="text-center mt-6">
                        <button
                            onClick={handleUpdatePassword}
                            className="!bg-blue-700 !text-white px-8 py-3 !rounded-lg !font-semibold !hover:bg-blue-800"
                        >
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
