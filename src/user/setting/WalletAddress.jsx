// import React from "react";

// export default function WalletAddress() {
//     return (
//         <div className="!p-6">

//             {/* CARD */}
//             <div className="bg-white shadow-md rounded-xl !p-6 border">

//                 {/* Heading */}
//                 <h2 className="!text-xl !font-semibold !mb-4">Your Wallet Address</h2>
//                 <hr className="!mb-6" />

//                 {/* Connected wallet */}
//                 <p className="!text-blue-900 !font-semibold !mb-2 break-words">
//                     Connected Wallet Address –
//                     <span className="!text-blue-700 !font-semibold !ml-1 break-all">
//                         0x8755f2dcb09c5b789f1f46144b3c37709f58962b
//                     </span>
//                 </p>


//                 <hr className="!my-6" />

//                 {/* FORM GRID */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 !gap-8">

//                     {/* WALLET INPUT */}
//                     <div>
//                         <label className=" !text-gray-500">
//                             New Wallet Address (USDT – BEP-20)
//                             <span className="!text-red-500">*</span>
//                         </label>

//                         <input
//                             type="text"
//                             placeholder="Enter your BEP-20 USDT wallet address"
//                             className="w-full border !rounded-lg !px-4 !py-3 !mt-2 !text-sm"
//                         />
//                     </div>

//                     {/* OTP INPUT + BUTTON */}
//                     <div>
//                         <label className=" !text-gray-500">
//                             One Time Password
//                             <span className="!text-red-500">*</span>
//                         </label>

//                         <div className="flex !mt-2 items-center gap-0">

//                             {/* REDUCED WIDTH INPUT */}
//                             <input
//                                 type="text"
//                                 placeholder="One Time Password"
//                                 className=" border rounded-l-lg !rounded-r-none !px-4 !py-3 !text-sm"
//                             />

//                             {/* BUTTON ALWAYS SAME LINE */}
//                             <button
//                                 className="!bg-blue-700  !text-white !px-6 !py-3 !rounded-r-lg !text-sm !font-semibold !hover:bg-blue-800 whitespace-nowrap">
//                                 Send OTP
//                             </button>

//                         </div>
//                     </div>


//                 </div>

//                 {/* CHECKBOX */}
//                 <div className="!mt-6 flex items-center !gap-2">
//                     <input type="checkbox" className="!w-4 !h-4" />
//                     <label className="!text-sm">Check me out</label>
//                 </div>

//                 {/* BUTTON */}
//                 <div className="!mt-8">
//                     <button className="!bg-blue-700 !text-white !px-8 !py-3 !rounded-lg !font-semibold !hover:bg-blue-800">
//                         Update Now
//                     </button>
//                 </div>

//             </div>
//         </div>
//     );
// }














import React, { useEffect, useState } from "react";
import useAuthStore from "../../store/authStore";
import useConstStore from "../../store/constStore";

export default function WalletAddress() {
    const token = useAuthStore((state) => state.token);
    const baseUrl = useConstStore((state) => state.baseUrl);

    const [walletAddress, setWalletAddress] = useState("");
    const [otp, setOtp] = useState("");
    const [checkMe, setCheckMe] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [sendingOtp, setSendingOtp] = useState(false);
    const [updatingWallet, setUpdatingWallet] = useState(false);




    useEffect(() => {
        const fetchWalletAddress = async () => {
            try {
                const res = await fetch(`${baseUrl}wallet-address`, {
                    method: "GET",
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();

                console.log("Wallet Address API ✅", data);

                if (!res.ok) {
                    console.error("Wallet Address API Error ❌", data);
                }

            } catch (error) {
                console.error("Wallet Address Fetch Failed ❌", error);
            }
        };

        fetchWalletAddress();
    }, [baseUrl, token]);



    /* ==============================
       SEND OTP API
    ============================== */
    const handleSendOtp = async () => {
        if (!walletAddress) {
            alert("Please enter wallet address");
            return;
        }

        try {
            setSendingOtp(true);

            const res = await fetch(`${baseUrl}send/wlt/otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ wallet_address: walletAddress }),
            });

            const data = await res.json();
            console.log("Send OTP API ✅", data);

            if (!res.ok || data.success === false) {
                alert(data.message || "Failed to send OTP");
                return;
            }

            setOtpSent(true);
            alert("✅ OTP sent successfully");

        } catch (error) {
            console.error("Send OTP Error ❌", error);
        } finally {
            setSendingOtp(false);
        }
    };


    /* ==============================
       UPDATE WALLET API
    ============================== */
    const handleUpdateWallet = async () => {
        if (!otpSent) {
            alert("Please send OTP first");
            return;
        }

        if (!otp) {
            alert("Please enter OTP");
            return;
        }

        if (!checkMe) {
            alert("Please confirm checkbox");
            return;
        }

        try {
            setUpdatingWallet(true);

            const res = await fetch(`${baseUrl}update-wallet-address`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    wallet_address: walletAddress,
                    otp: otp,
                    check_me: 1,
                }),
            });

            const data = await res.json();
            console.log("Update Wallet API ✅", data);

            // 🔥 MOST IMPORTANT FIX
            if (
                !res.ok ||
                data.success === false ||
                data.message?.toLowerCase().includes("otp")
            ) {
                alert(data.message || "Invalid OTP");
                return;
            }

            alert("🎉 Wallet address updated successfully");

            // reset
            setWalletAddress("");
            setOtp("");
            setCheckMe(false);
            setOtpSent(false);

        } catch (error) {
            console.error("Update Wallet Error ❌", error);
        } finally {
            setUpdatingWallet(false);
        }
    };

    return (
        <div className="p-6">
            <div className="bg-white shadow-md rounded-xl p-6 border">

                <h2 className="text-xl font-semibold mb-4">Your Wallet Address</h2>
                <hr className="mb-6" />

                {/* WALLET INPUT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div>
                        <label className="text-gray-500">
                            New Wallet Address (USDT – BEP-20)
                            <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={walletAddress}
                            onChange={(e) => setWalletAddress(e.target.value)}
                            placeholder="Enter your BEP-20 USDT wallet address"
                            className="w-full border rounded-lg px-4 py-3 mt-2 text-sm"
                        />
                    </div>

                    {/* OTP */}
                    <div>
                        <label className="text-gray-500">
                            One Time Password
                            <span className="text-red-500">*</span>
                        </label>

                        <div className="flex mt-2 items-center">
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="One Time Password"
                                className="border !rounded-l-lg !rounded-r-none px-4 py-3 text-sm"
                                disabled={!otpSent}
                            />

                            {/* <button
                                onClick={handleSendOtp}
                                disabled={loading}
                                className="!bg-blue-700 !text-white px-6 py-3 !rounded-r-lg !text-sm !font-semibold !hover:bg-blue-800 whitespace-nowrap"
                            >
                                {loading ? "Sending..." : "Send OTP"}
                            </button> */}

                            <button
                                onClick={handleSendOtp}
                                disabled={sendingOtp || otpSent}
                                className="!bg-blue-700 !text-white px-6 py-3 border !rounded-r-lg !text-sm !font-semibold !hover:bg-blue-800 whitespace-nowrap"

                            >
                                {sendingOtp ? "Sending..." : otpSent ? "OTP Sent" : "Send OTP"}
                            </button>


                        </div>
                    </div>
                </div>

                {/* CHECKBOX */}
                <div className="mt-6 flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={checkMe}
                        onChange={(e) => setCheckMe(e.target.checked)}
                        className="w-4 h-4"
                    />
                    <label className="text-sm">
                        I confirm this wallet address is correct
                    </label>
                </div>

                {/* UPDATE BUTTON */}
                <div className="mt-8">
                    {/* <button
                        onClick={handleUpdateWallet}
                        disabled={loading}
                        className="!bg-blue-700 !text-white px-8 py-3 !rounded-lg !font-semibold hover:bg-blue-800"
                    >
                        Update Now
                    </button> */}

                    <button
                        onClick={handleUpdateWallet}
                        disabled={updatingWallet}
                        className="!bg-blue-700 !text-white px-8 py-3 !rounded-lg !font-semibold hover:bg-blue-800"
                    >
                        {updatingWallet ? "Updating..." : "Update Now"}
                    </button>

                </div>

            </div>
        </div>
    );
}
