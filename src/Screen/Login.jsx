import { useNavigate } from "react-router"
import useEthers from "../hooks/useEthers";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { isErrorModalVisible, setMessage } from "../redux/slice/modalSlice";
import { ethers, formatUnits } from "ethers";
import contractAbi from "../contractAbi.json";
// import erc20Abi from "../erc20Abi.json";
// import ErrorModal from "../modal/ErrorModal";

function Login() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false)
  const navigate = useNavigate();
  const { connectWallet, provider } = useEthers();
  const isConnected = useSelector((state) => state.user.isConnected);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const [loading, setLoading] = useState(false);
  const CONTRACT_ADDRESS = "0x63E166d0177d44D1A0B23D679457f565A2c21079";
  const handleConnect = async () => {
    setLoading(true);
    await connectWallet();
    const network = await provider.getNetwork();
    if (network.chainId !== 56) { 
      alert("Please switch your wallet to Ethereum Mainnet!");
      setLoading(false);
      return;
    }
    setLoading(false);
  };
  const checkRegistration = async (address) => {
    if (!provider) return false;
    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractAbi, provider);
      const registered = await contract.isUserExists(address);
      
      return registered;
    } catch (err) {
      console.error("Error checking registration:", err);
      return false;
    }
  };


  const handleLogin = async () => {
    if (!walletAddress) return;
    const registered = await checkRegistration(walletAddress);

    if (registered) {
      navigate("/dashboard");
    } else {
      // navigate("/dashboard");
      // dispatch(setMessage("Connected wallet is not registered."));
      // dispatch(isErrorModalVisible(true));
      alert("Connected wallet is not registered.")
      // navigate("/register");
      setTimeout(() => {
        dispatch(isErrorModalVisible(false));
        navigate("/register");
      }, 2000);
    }
  };
  

  

  const go = (path) => {
    navigate(path)
    setOpen(false)
  }
  
  return (
    <div className="min-h-screen bg-[#f4f8fd] px-4 pt-16">
      
      <div className="w-full max-w-[500px] mx-auto">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="h-[1px] w-28 bg-gradient-to-r from-transparent to-[#2563eb]" />
            <p className="text-[#1e3a8a] text-sm tracking-wide whitespace-nowrap">
              GBK Utility Builder Smart Contract
            </p>
            <span className="h-[1px] w-28 bg-gradient-to-l from-transparent to-[#22c55e]" />
          </div>

          <h2 className="text-[#2563eb] text-3xl font-semibold">
            Login
          </h2>
        </div>

        {/* ===== CARD ===== */}
        <div className="
          relative
          rounded-2xl p-8
          bg-white
          border border-blue-100
          shadow-[0_10px_40px_rgba(37,99,235,0.25)]
        ">

          {/* ===== ICON WITH REAL WORKING ANIMATION ===== */}
          {/* ===== SINGLE ICON CIRCLE WITH ANIMATED BORDER ===== */}
<div className="flex justify-center mb-6">
  <div
    className="
      relative w-16 h-16 rounded-full
      flex items-center justify-center
      bg-white
      shadow-[0_0_20px_rgba(37,99,235,0.25)]
    "
    style={{
      border: "2px solid transparent",
      background:
        "linear-gradient(#fff, #fff) padding-box, linear-gradient(90deg, #2563eb, #22c55e) border-box",
      animation: "spin 6s linear infinite",
    }}
  >
    <svg
      width="28"
      height="28"
      fill="none"
      stroke="#2563eb"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" />
      <path d="M12 14c-5 0-9 2-9 5v3h18v-3c0-3-4-5-9-5z" />
    </svg>
  </div>
</div>

          <h3 className="text-[#1e3a8a] text-center text-lg font-semibold mb-2">
            Login To Your Personal Account GBANK APY(GBK) BNB SMARTCHAIN
          </h3>

          <p className="text-gray-500 text-sm text-center mb-6">
            For access to all the features of your personal account, log in using your wallet.
          </p>

          <div className="h-[1px] bg-blue-100 mb-6" />

          {/* ===== BUTTON ===== */}
          {!isConnected ? (
          <button
            onClick={handleConnect}
            className="
              w-full h-14 rounded-full
              bg-gradient-to-r from-[#2563eb] to-[#22c55e]
              text-white text-lg font-semibold
              shadow-[0_8px_30px_rgba(37,99,235,0.45)]
              hover:scale-[1.02]
              transition
            "
            disabled={loading}
          >
            {loading ? "Connecting..." : "CONNECT WALLET"}
          </button>
          ): (
            <button
            onClick={handleLogin}
            className="
              w-full h-14 rounded-full
              bg-gradient-to-r from-[#2563eb] to-[#22c55e]
              text-white text-lg font-semibold
              shadow-[0_8px_30px_rgba(37,99,235,0.45)]
              hover:scale-[1.02]
              transition
            "
          >
            Login
          </button>
          )}
        </div>
      </div>

      {/* GLOBAL KEYFRAMES */}
    <style>
{`
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`}
</style>


    </div>
  )
}

export default Login;

