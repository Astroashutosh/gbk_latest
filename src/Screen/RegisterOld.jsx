import { useNavigate, useSearchParams } from "react-router";
import useEthers from "../hooks/useEthers";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { isErrorModalVisible, setMessage } from "../redux/slice/modalSlice";
import { ethers } from "ethers";
import contractAbi from "../contractAbi.json";
import ErrorModal from "../modal/ErrorModal";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { connectWallet, provider } = useEthers();
  const [searchParams] = useSearchParams();
  
  useEffect(() => {
    const ref = searchParams.get("ref");
    const pos = searchParams.get("pos");

    if (ref) {
      setSponsorId(ref);
    }

    if (pos === "L" || pos === "R") {
      setPosition(pos);
    }
  }, [searchParams]);
  const isConnected = useSelector((state) => state.user.isConnected);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const isFromReferral = !!searchParams.get("ref");

  const [loading, setLoading] = useState(false);
  const [sponsorId, setSponsorId] = useState("");
  const [position, setPosition] = useState("L"); // default selection

  const CONTRACT_ADDRESS = "0x63E166d0177d44D1A0B23D679457f565A2c21079";

  const handleConnect = async () => {
    setLoading(true);
    await connectWallet();
    setLoading(false);
  };

  const handleRegistration = async () => {
    if (!walletAddress) {
      // dispatch(setMessage("Please connect your wallet!"));
      // dispatch(isErrorModalVisible(true));
      alert("Please connect your wallet!");
      return;
    }

    if (!sponsorId || !position) {
      // dispatch(setMessage("Sponsor ID and position are required."));
      // dispatch(isErrorModalVisible(true));
      alert("Sponsor ID and position are required.");
      return;
    }

    if (sponsorId === walletAddress) {
      // dispatch(setMessage("Referral ID cannot be your own wallet!"));
      // dispatch(isErrorModalVisible(true));
      alert("Referral ID cannot be your own wallet!");
      return;
    }

    try {
      const signer = await provider.getSigner();
      const readContract = new ethers.Contract(
        CONTRACT_ADDRESS,
        contractAbi,
        provider
      );
      const userExists = await readContract.isUserExists(walletAddress);
      if (userExists) {
        // dispatch(setMessage("Account already exists!"));
        // dispatch(isErrorModalVisible(true));
        alert("Account already exists!");
        return;
      }

      // Check if sponsor/referrer exists
      const refAddress = await readContract.referralCodeToAddress(sponsorId);
      if (
        !refAddress ||
        refAddress === "0x0000000000000000000000000000000000000000"
      ) {
        // dispatch(setMessage("Invalid sponsor ID or does not exist!"));
        // dispatch(isErrorModalVisible(true));
        alert("Invalid sponsor ID or does not exist!");
        return;
      }

      // Send transaction
      // const gasPrice = await provider.getGasPrice();
      // console.log(gasPrice);
      const writeContract  = new ethers.Contract(CONTRACT_ADDRESS, contractAbi, signer);
      const confirmMessage = `You are about to register with Sponsor ID: ${sponsorId} and Position: ${position}. Do you want to continue?`;
      const isConfirmed = window.confirm(confirmMessage);
      if (!isConfirmed) return; 
      const tx = await writeContract.registerUser(refAddress, position);
      await tx.wait();

      // Optional: fetch user details
      const userDetails = await readContract.users(walletAddress);
      localStorage.setItem("user_id", userDetails.id);
      localStorage.setItem("wallet_address", walletAddress);

      // dispatch(setMessage("Registration successful! Redirecting..."));
      // dispatch(isErrorModalVisible(true));
      alert("Registration successful! Redirecting to dashboard...");

      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      console.error(err);
      // dispatch(setMessage("Blockchain registration failed."));
      // dispatch(isErrorModalVisible(true));
      alert("Blockchain registration failed.");
    }
  };  
    
  return (
    <div className="min-h-screen bg-[#f4f8fd] px-4 pt-20">
      
      <div className="w-full max-w-[500px] mx-auto">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-[1px] w-28 bg-gradient-to-r from-transparent to-[#2563eb]" />
            <p className="text-gray-800 text-base tracking-wide whitespace-nowrap">
              GBK Utility Builder Smart Contract
            </p>
            <span className="h-[1px] w-28 bg-gradient-to-l from-transparent to-[#22c55e]" />
          </div>

          <h2 className="text-[#2563eb] text-3xl font-semibold">
            Registration
          </h2>
        </div>

        {/* ===== CARD ===== */}
        <div
          className="
            rounded-2xl p-8
            bg-white
            border border-blue-100
            shadow-[0_10px_45px_rgba(37,99,235,0.3)]
          "
        >

          {/* ===== ICON (Login style animation) ===== */}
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
                <path d="M21 12a9 9 0 11-9-9" />
                <path d="M21 3v9h-9" />
              </svg>
            </div>
          </div>

          <h3 className="text-[#1e3a8a] text-center text-lg font-semibold mb-2">
            User Registration with Wallet Address GBANK APY(GBK) BNB SMARTCHAIN
          </h3>

          <p className="text-gray-500 text-base text-center mb-6">
            Please connect your wallet
          </p>

          <div className="h-[1px] bg-blue-100 mb-6" />

          {/* ===== SPONSOR ID ===== */}
          <label className="text-black text-base font-semibold mb-2 text-center block">
            Enter Sponsor ID
          </label>
          <input
            type="text"
            value={sponsorId}
            readOnly={isFromReferral}
            onChange={(e) => setSponsorId(e.target.value)}
            className={`w-full h-12 rounded-full px-5 mb-6
              border border-gray-300 text-gray-800 text-base
              focus:outline-none focus:ring-2 focus:ring-[#2563eb]
              ${isFromReferral ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
            `}
          />

          {/* ===== POSITION ===== */}
          <p className="text-black font-semibold text-base text-center mb-4">
            Select Position
          </p>

          <div className="
            flex items-center justify-between
            border border-gray-300
            rounded-full px-6 py-3 mb-7
            text-gray-800 text-base
          ">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="pos" value="L"
                    checked={position === "L"}
                    onChange={(e) => setPosition(e.target.value)}/>
              Alpha
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" 
              name="pos" 
              value="R"
              checked={position === "R"}
              onChange={(e) => setPosition(e.target.value)}/>
              Beta
            </label>
          </div>

          {/* ===== SUBMIT ===== */}
          <button
            onClick={isConnected ? handleRegistration : handleConnect}
            className="
              w-full h-14 rounded-full
              bg-gradient-to-r from-[#2563eb] to-[#22c55e]
              text-white text-lg font-semibold
              shadow-[0_0_35px_rgba(37,99,235,0.5)]
              hover:scale-[1.02]
              transition
            "
          >
            {isConnected ? "SUBMIT" : "CONNECT WALLET"}
          </button>
        </div>
      </div>

      {/* ===== ANIMATION ===== */}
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

export default Register;
