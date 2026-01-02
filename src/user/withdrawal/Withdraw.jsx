import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { useDispatch, useSelector } from "react-redux";
import contractAbi from "../../contractAbi.json";
import tokenAbi from "../../tokenAbi.json";

export default function WithdrawCard() {
  const dispatch = useDispatch();
    const contractAddress = useSelector((state) => state.user.contractAddress);
    const tokenAddress = useSelector((state) => state.user.GbkAddress);
    const walletAddress = useSelector((state) => state.user.walletAddress);
    const [amount, setAmount] = useState("");
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    const fetchBalance = async () => {
      if (!walletAddress || !tokenAddress || !window.ethereum) return;
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const tokenContract = new ethers.Contract(tokenAddress, tokenAbi, provider);
        const rawBalance = await tokenContract.balanceOf(walletAddress);
        setBalance(Number(ethers.formatUnits(rawBalance, 8)).toFixed(4));
      } catch (err) {
        console.error("Error fetching balance:", err);
      }
    };
    fetchBalance();
  }, [walletAddress, tokenAddress, contractAddress]);

  const handleWithdraw = async () => {
  if (!walletAddress) {
    alert("No connected wallet.");
    return;
  }

  if (!amount || Number(amount) <= 0) {
    alert("Invalid amount.");
    return;
  }

  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const mainContract = new ethers.Contract(contractAddress, contractAbi, signer);
    const tokenContract = new ethers.Contract(tokenAddress, tokenAbi, signer);

    // Contract balance as BigNumber
    const contractBalance = await tokenContract.balanceOf(contractAddress);
    const bigAmount = ethers.parseUnits(amount, 8); // GBK has 8 decimals in your code
    console.log(bigAmount)
    if (bigAmount>contractBalance) {
      alert("Contract balance is low.");
      return;
    }

    // Minimum withdraw as BigNumber
    // const minWithdraw = await mainContract.minWithdraw();
    // if (bigAmount<minWithdraw) {
    //   alert(`Minimum withdrawable amount is ${ethers.formatUnits(minWithdraw, 8)}`);
    //   return;
    // }

    const confirmWithdraw = window.confirm(`Are you sure to withdraw ${amount} GBK? Press OK to continue!`);
    if (!confirmWithdraw) return;

    setLoading(true);

    // Correct way to call withdraw in Ethers v6
    const tx = await mainContract.withdraw(bigAmount,0);
    console.log(tx)
    await tx.wait();

    alert("Withdrawal Successful.");
    setTimeout(() => window.location.reload(), 2000);
  } catch (err) {
    console.error("Error withdrawing:", err.message);
    alert("Something went wrong.");
  } finally {
    setLoading(false);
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
          Withdraw Amount
        </h2>

        <div className="h-[1px] bg-white/20 mb-6" />

        {/* CONTRACT BALANCE */}
        <p className="text-center text-[#8fd14f]  font-semibold text-md mb-6">
          Withdrawal Amount:
          <span className="text-white font-medium">{balance ?? "Loading..."}</span>
        </p>

        {/* INPUT LABEL */}
        <p className="text-center text-white text-md font-semibold mb-3">
          Enter Amount
        </p>

        {/* INPUT */}
        <input
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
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
            disabled={loading}
            onClick={handleWithdraw}
            className="
              px-10 py-3 rounded-full
              bg-gradient-to-r from-[#2c78c4] to-[#3a8bd3]
              text-white font-semibold tracking-wide
              shadow-md hover:opacity-90 transition
            "
          >
            {loading ? "Processing..." : "WITHDRAW"}
          </button>
        </div>
      </div>
    </div>
  );
}
