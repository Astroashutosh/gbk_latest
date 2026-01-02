import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import contractAbi from "../../contractAbi.json";
function TopDetails() {
  const dispatch = useDispatch();
  const contractAddress = useSelector((state) => state.user.contractAddress);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const [userData, setUserData] = useState(null);

  const loadUserData = async (provider, walletAddress) => {
    if (!provider || !walletAddress) return;
    const contract = new ethers.Contract(contractAddress, contractAbi, provider);
    const user = await contract.users(walletAddress);
    let sponsorCode = "No referral";

    if (
      user.referrer &&
      user.referrer !== "0x0000000000000000000000000000000000000000"
    ) {
      const sponsor = await contract.users(user.referrer);
      sponsorCode = sponsor.referralCode;
    }

    const data = {
      referralCode: user.referralCode,
      sponsorCode,
      balance: ethers.formatUnits(user.balance, 8) + " GBK",
      totalEarnings: ethers.formatUnits(user.totalbalance, 18) + " GBK",
      totalWithdrawn: ethers.formatUnits(user.totalWithdrawn ?? 0n, 8) + " GBK",
    };
    return data;
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (!walletAddress) return;

      if (!window.ethereum) {
        console.error("Metamask not found");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const data = await loadUserData(provider, walletAddress);
      setUserData(data);
    };

    fetchUser();
  }, [walletAddress, contractAddress]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
          {[
              ["Total GBK Balance", userData?.balance ?? "0 GBK", "normal"],
              ["GBANK APP INFO", null, "appinfo"],
              ["Total Earnings", userData?.totalEarnings ?? "0 GBK", "normal"],
              ["Total Withdrawn", userData?.totalWithdrawn ?? "0 GBK", "normal"],
            ].map(([label, value, type], i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-4 text-center min-h-[130px] flex flex-col justify-center"
            >
              {/* ===== HEADING ===== */}
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
                <p className="text-[12px] sm:text-[13px] font-medium text-[#6b7a90] whitespace-nowrap">
                  {label}
                </p>
                <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
              </div>

              {/* ===== CONTENT ===== */}
              {type === "appinfo" ? (
                <div className="mt-1 leading-tight">
                  <p className="text-[12px] text-[#6b7a90]">GBANK APP ID</p>
                  <p className="text-[16px] font-bold text-[#044794]">
                    {userData?.referralCode ?? "Loading..."}
                  </p>

                  <p className="mt-2 text-[12px] text-[#6b7a90]">Invited By</p>
                  <p className="text-[14px] font-semibold text-[#044794]">
                    {userData?.sponsorCode ?? "Loading..."}
                  </p>
                </div>
              ) : (
                <p className="mt-1 text-[20px] sm:text-[22px] lg:text-[24px] font-bold text-[#044794]">
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>

    </>
  )
}

export default TopDetails