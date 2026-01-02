import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import contractAbi from "../../contractAbi.json";
function ReferralLink() {
  const dispatch = useDispatch();
  const contractAddress = useSelector((state) => state.user.contractAddress);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const [userData, setUserData] = useState(null);

  const loadUserData = async (provider, walletAddress) => {
    if (!provider || !walletAddress) return;
    const contract = new ethers.Contract(contractAddress, contractAbi, provider);
    const user = await contract.users(walletAddress);

    return { referralCode: user.referralCode };
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (!walletAddress || !window.ethereum) return;
      const provider = new ethers.BrowserProvider(window.ethereum);
      const data = await loadUserData(provider, walletAddress);
      setUserData(data);
    };
    fetchUser();
  }, [walletAddress, contractAddress]);

  const [copied, setCopied] = useState(null);

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);

      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      alert("Copy failed");
    }
  };
  
  const baseUrl = "https://gbkutility.gbkai.com/register/";
  const displayAlphaLink = userData ? `${baseUrl}${userData.referralCode}` : "Loading...";
  const displayBetaLink = userData ? `${baseUrl}${userData.referralCode}` : "Loading...";
  const copyAlphaLink = userData ? `${baseUrl}${userData.referralCode}?pos=L` : "";
  const copyBetaLink = userData ? `${baseUrl}${userData.referralCode}?pos=R` : "";

  return (
    <div className="w-full bg-[#eef4fb] rounded-xl px-4 sm:px-6 py-4 shadow-sm mb-6">
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ===== REFERRAL LINK ALPHA ===== */}
        <div className="flex flex-col sm:flex-row items-start gap-3 flex-1">
          <div
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-lg shrink-0"
            style={{ backgroundColor: "#2c6fd6" }}
          >
            🔗
          </div>

          <div className="w-full">
            <p className="text-[14px] sm:text-[15px] font-semibold text-[#044794] mb-1">
              Referral Link Alpha
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              <input
                className="w-full border rounded px-3 py-2 text-[13px]"
                value={displayAlphaLink}
                readOnly
              />

              <button
                onClick={() => handleCopy(copyAlphaLink, "alpha")}
                className={`w-full sm:w-auto px-4 py-2 rounded text-[13px] text-white
                  ${copied === "alpha" ? "bg-green-600" : "bg-[#1e64c8]"}`}
              >
                {copied === "alpha" ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        {/* ===== REFERRAL LINK BETA ===== */}
        <div className="flex flex-col sm:flex-row items-start gap-3 flex-1">
          <div
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-lg shrink-0"
            style={{ backgroundColor: "#3fa96b" }}
          >
            🔗
          </div>

          <div className="w-full">
            <p className="text-[14px] sm:text-[15px] font-semibold text-[#044794] mb-1">
              Referral Link Beta
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              <input
                className="w-full border rounded px-3 py-2 text-[13px]"
                value={displayBetaLink}
                readOnly
              />

              <button
                onClick={() => handleCopy(copyBetaLink, "beta")}
                className={`w-full sm:w-auto px-4 py-2 rounded text-[13px] text-white
                  ${copied === "beta" ? "bg-green-600" : "bg-[#1e64c8]"}`}
              >
                {copied === "beta" ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ReferralLink;
