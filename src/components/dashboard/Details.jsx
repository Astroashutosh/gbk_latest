import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import contractAbi from "../../contractAbi.json";

function Details() {
  const dispatch = useDispatch();
    const contractAddress = useSelector((state) => state.user.contractAddress);
    const walletAddress = useSelector((state) => state.user.walletAddress);
    const [userData, setUserData] = useState(null);
    const loadUserData = async (provider, walletAddress) => {
      if (!provider || !walletAddress) return;
      const contract = new ethers.Contract(contractAddress, contractAbi, provider);
      const user = await contract.users(walletAddress);
      const details = await contract.user_details(walletAddress);
      
      const alpha = Number(ethers.formatUnits(details.leftBusiness, 8));
      const beta = Number(ethers.formatUnits(details.rightBusiness, 8));
      const matched = Math.min(alpha, beta);
  
      const data = {
        totalStaked: Number(ethers.formatUnits(user.totalStaked ?? 0n, 8)),
        balance: Number(ethers.formatUnits(user.balance ?? 0n, 18)),
        capping: Number(ethers.formatUnits(user.totalCapping ?? 0n, 8)),
        alphaVolume: alpha,
        betaVolume: beta,
        matchedVolume: matched,
        alphaCarryForward: alpha - matched,
        betaCarryForward: beta - matched,
        alphaCount: Number(details.leftCount ?? 0),
        betaCount: Number(details.rightCount ?? 0),
        alphaPaidCount: Number(details.leftPaidCount ?? 0),
        betaPaidCount: Number(details.rightPaidCount ?? 0),
        totalMatchingEarned: Number(ethers.formatUnits(user.matchIncome ?? 0n, 8)),
        selfStakingBonus: Number(ethers.formatUnits(user.totalROI ?? 0n, 8)),
        stakingCount: Number(details.DirectStaked ?? 0n, 18),
        utilityStatus: true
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

    const handleRoi = async () => {
      if (!walletAddress) {
        alert("No account connected!");
        return;
      }

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const writeContract = new ethers.Contract(contractAddress, contractAbi, signer);
        const confirmWithdraw = window.confirm(`Are you sure to claim GBK? Press OK to continue!`);
        if (!confirmWithdraw) return;
        const tx = await writeContract.calculateStakingBalance(walletAddress);

        await tx.wait();
        alert("Claim GBK successfully!");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } catch (err) {
        console.error("Transaction error:", err);
        alert("Error generating ROI.");
      }
    };

    const displayData = [
      ["My Self", userData ? `GBK ${userData.totalStaked.toFixed(2)}` : "GBK 0.00"],
      ["Capital", userData ? `GBK ${userData.balance.toFixed(2)} / GBK ${userData.capping.toFixed(2)}` : "GBK 0.00 / GBK 0.00"],
      ["Alpha Volume", userData ? `GBK ${userData.alphaVolume.toFixed(2)}` : "GBK 0.00"],
      ["Matched Volume Forward Volume", userData ? `GBK ${userData.matchedVolume.toFixed(2)}` : "GBK 0.00"],
      ["Beta Volume", userData ? `GBK ${userData.betaVolume.toFixed(2)}` : "GBK 0.00"],
      ["Alpha Carry Forward Volume", userData ? `GBK ${userData.alphaCarryForward.toFixed(2)}` : "GBK 0.00"],
      ["Beta Carry Forward Volume", userData ? `GBK ${userData.betaCarryForward.toFixed(2)}` : "GBK 0.00"],
      ["Alpha Count", userData ? `${userData.alphaCount} Partner${userData.alphaCount !== 1 ? "s" : ""}` : "0 Partner"],
      ["Beta Count", userData ? `${userData.betaCount} Partner${userData.betaCount !== 1 ? "s" : ""}` : "0 Partner"],
      ["Alpha Paid Count", userData ? `${userData.alphaPaidCount} Partner${userData.alphaPaidCount !== 1 ? "s" : ""}` : "0 Partner"],
      ["Beta Paid Count", userData ? `${userData.betaPaidCount} Partner${userData.betaPaidCount !== 1 ? "s" : ""}` : "0 Partner"],
      ["Total Matching Earned", userData ? `GBK ${userData.totalMatchingEarned.toFixed(2)}` : "GBK 0.00"],
      ["Utility Status", userData ? (userData.utilityStatus ? "Yes" : "No") : "No"],
      ["Self Staking Bonus", userData ? `GBK ${userData.selfStakingBonus.toFixed(2)}` : "GBK 0.00"],
      ["Staking Count", userData ? userData.stakingCount : 0]
    ];
  return (
   <>
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">

          {displayData.map(([label, value], i) => (
            <div key={i} className="bg-white rounded-xl shadow p-4 text-center">

              {/* HEADING */}
              <p className="text-[16px] font-medium text-[#022752]">
                {label}
              </p>

              {/* UNDERLINE (IMAGE LIKE) */}
              <div className="mx-auto mt-2 mb-2 h-[1px] w-[60%] rounded-full bg-gradient-to-r from-[#1e64c8] to-[#3fa96b]" />

              {/* VALUE */}
              <p className="text-[16px] sm:text-[17px] lg:text-[20px] font-bold text-[#044794]">
                {value}
              </p>

            </div>
          ))}

          {/* CALCULATE BONUS */}
          <div className="bg-white rounded-xl shadow p-4 flex items-center justify-center">
            <button onClick={handleRoi} className="w-full py-3 rounded-lg bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]
      text-white font-semibold text-[15px]">
              Calculate Bonus
            </button>
          </div>

        </div>
   
   </>
  )
}

export default Details;