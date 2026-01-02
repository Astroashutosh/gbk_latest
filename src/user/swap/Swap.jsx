import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";
import tokenAbi from "../../tokenAbi.json";

export default function Swap() {
  const dispatch = useDispatch();
  const contractAddress = useSelector((state) => state.user.contractAddress);
  const tokenAddress = useSelector((state) => state.user.USDTAddress);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const [amount, setAmount] = useState("");
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    const fetchBalance = async () => {
      if (!walletAddress || !tokenAddress || !window.ethereum) return;

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const tokenContract = new ethers.Contract(tokenAddress, tokenAbi, provider);

        const rawBalance = await tokenContract.balanceOf(walletAddress);
        const formatted = Number(ethers.formatUnits(rawBalance, 18)).toFixed(4);

        setBalance(formatted);
      } catch (err) {
        console.error("Error fetching balance:", err);
        setBalance("0.00");
      }
    };

    fetchBalance();
  }, [walletAddress, tokenAddress]);

  const handleSwap = async () => {
    
    if (!walletAddress) {
      alert("No account connected!");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const mainContract = new ethers.Contract(contractAddress, contractAbi, signer);
      const tokenContract = new ethers.Contract(
        tokenAddress,
        tokenAbi,
        signer
      );

      const minimumInvestment = await mainContract.minimumInvestment();
      if (Number(amount) < Number(ethers.formatUnits(minimumInvestment, 18))) {
         alert(`Minimum investment amount is ${ethers.formatUnits(minimumInvestment, 18)}`);
        return;
      }

      const bigAmount = ethers.parseUnits(amount, 18);
      const confirmWithdraw = window.confirm(`Are you sure to swap ${bigAmount}? Press OK to continue!`);
      if (!confirmWithdraw) return;

      const approveTx = await tokenContract.approve(contractAddress, bigAmount);
      await approveTx.wait();

      // Stake tokens
      const stakeTx = await mainContract.stakeTokens(bigAmount, bigAmount);
      await stakeTx.wait();

       alert("Swapped successfully!");
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Transaction error:", err);
      toastr.error("Error generating ROI.");
    }
  };

  return (
    <div className="w-full flex justify-center py-10">
      <div
        className="w-full max-w-xl rounded-2xl p-8
        bg-gradient-to-r from-[#1b4f9c] via-[#2c78c4] to-[#3a8bd3]
        border border-[#2c78c4]/40 shadow-xl"
      >
        {/* TITLE */}
        <h2 className="text-center text-white text-xl font-semibold mb-4">
          Swap
        </h2>

        <div className="h-[1px] bg-white/20 mb-6" />

        {/* CONTRACT BALANCE */}
        <p className="text-center text-[#8fd14f]  font-semibold text-md mb-6">
          Wallet Balance:
          <span className="text-white font-medium">{balance ?? "Loading..."}</span>
        </p>

        {/* INPUT LABEL */}
        <p className="text-center text-white font-semibold text-md mb-3">
          Enter Amount
        </p>

        {/* INPUT */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className="
            w-full h-14 rounded-full px-6
            bg-[#0b2a45]
            border border-[#2c78c4]
            text-white placeholder:text-white/40
            focus:outline-none focus:ring-2 focus:ring-[#3a8bd3]
            mb-6
          "
        />

        {/* SUBMIT BUTTON */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="
              px-10 py-3 rounded-full
              bg-gradient-to-r from-[#2c78c4] to-[#3a8bd3]
              text-white font-semibold tracking-wide
              shadow-md hover:opacity-90 transition
            "
          >
            Swap
          </button>
        </div>
      </div>
    </div>
  );
}
