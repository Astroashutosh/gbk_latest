import { Menu, X } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"
import { useDispatch, useSelector } from "react-redux";

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const address = useSelector((state) => state.user.walletAddress);
  const isConnected = useSelector((state) => state.user.isConnected);

  const go = (path) => {
    navigate(path)
    setOpen(false)
  }

  const formatAddress = (addr) => {
    // console.log(addr);
    if (!addr) return "";
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  const handleConnect = async () => {
    await connectWallet();
  };
  return (
    <nav className="w-full bg-gradient-to-r from-[#1e64c8] via-[#3fa9f5] to-[#3fa96b]">

      {/* ===== TOP BAR ===== */}
      <div className="h-[64px] px-5 lg:px-24 flex items-center justify-between">

        {/* LOGO */}
        <img src="/logo/logo.webp" alt="logo" className="h-9" />

        {/* CENTER MENU (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-10 text-sm font-semibold text-white tracking-wide">
          <span
            onClick={() => go("/")}
            className="cursor-pointer hover:text-[#022752] transition"
          >
            HOME
          </span>
          <span
            onClick={() => go("/")}
            className="cursor-pointer hover:text-[#022752] transition"
          >
            LOGIN
          </span>
          <span
            onClick={() => go("/register/:referralCode")}
            className="cursor-pointer hover:text-[#022752] transition"
          >
            REGISTRATION
          </span>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* CONNECT WALLET (DESKTOP ONLY) */}
          {isConnected ? (
            <button className="hidden lg:block px-5 py-2 rounded-md text-sm font-semibold text-white bg-[#022752]">
              {formatAddress(address)}
            </button>
          ) : (
            <button onClick={handleConnect} className="hidden lg:block px-5 py-2 rounded-md text-sm font-semibold text-white bg-[#022752] hover:bg-[#021c3f] transition">
              Connect Wallet
            </button>
          )}

          {/* TOGGLE (MOBILE) */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {open && (
        <div className="lg:hidden bg-gradient-to-r from-[#1e64c8] via-[#3fa9f5] to-[#3fa96b] border-t border-white/30">
          <div className="flex flex-col px-6 py-4 gap-4 text-white font-semibold text-sm">
            <span onClick={() => go("/")} className="cursor-pointer">
              HOME
            </span>
            <span onClick={() => go("/")} className="cursor-pointer">
              LOGIN
            </span>
            <span onClick={() => go("/register/:referralCode")} className="cursor-pointer">
              REGISTRATION
            </span>

            <button
              className="
                mt-2 px-4 py-2 rounded-md text-sm font-semibold text-white
                bg-[#022752]
              "
            >
              Connect Wallet
            </button>
          </div>
        </div>
      )}

    </nav>
  )
}
