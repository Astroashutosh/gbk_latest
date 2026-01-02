import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { ethers } from "ethers";
import contractAbi from "../../contractAbi.json";

function MainStrip() {
  const dispatch = useDispatch();
  const contractAddress = useSelector((state) => state.user.contractAddress);
  const walletAddress = useSelector((state) => state.user.walletAddress);
  const [userData, setUserData] = useState(null);

  const loadUserData = async (provider, walletAddress) => {
    if (!provider || !walletAddress) return;
    const contract = new ethers.Contract(contractAddress, contractAbi, provider);
    const userDetails = await contract.user_details(walletAddress);
    
    const left = Number(ethers.formatUnits(userDetails.leftBusiness, 8));
    const right = Number(ethers.formatUnits(userDetails.rightBusiness, 8));

    const data = {
      alphaVolume: left + " GBK",
      betaVolume: right + " GBK",
      matchedVolume: Math.min(left, right), // Take the smaller leg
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
     <div className="relative rounded-2xl bg-white shadow mb-10">

          {/* HEADER STRIP */}
          <div className="relative h-[40px] w-full rounded-t-2xl bg-gradient-to-r from-[#1e64c8] via-[#3fa9f5] to-[#3fa96b]" />

          {/* BACKGROUND IMAGE */}
          <div
            className="absolute inset-0 top-[20px] bg-cover bg-center"
            style={{ backgroundImage: "url('/images/strip-bg.png')" }}
          />

          <div className="relative px-4 sm:px-6 lg:px-10 ">

            {/* CARDS GRID */}
            {/* <div className="relative grid grid-cols-1 lg:grid-cols-3 items-end gap-6"> */}
            <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-end ">

              {/* ===== ALPHA CARD ===== */}
              {/* <div className="relative z-10 -translate-y-[50px]"> */}
              <div className="relative z-10 pt-6 sm:pt-8 lg:pt-0 lg:-translate-y-[50px]">


                <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                  <div className="relative h-14 flex items-center px-4 text-white text-[14px] font-semibold
            bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]">
                    GBK Builder Alpha
                    <div className="absolute bottom-[-8px] left-0 w-full h-[16px] bg-white rounded-t-[100%]" />
                  </div>

                  <div className="p-4 text-center">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-[15px] font-medium text-[#6b7a90] whitespace-nowrap">
                        Team Volume
                      </p>
                      <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
                    </div>

                    <div className="mt-2 py-2 rounded-md text-white text-[16px] lg:text-[24px] font-bold
              bg-gradient-to-r from-[#1e64c8] to-[#3fa9f5]">
                      {userData?.alphaVolume ?? "0 "} <span className="text-[13px] font-semibold opacity-90"></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== MATCHED VOLUME ===== */}
              <div className="relative absolute left-1/2 lg:top-[30px] -translate-x-1/2 z-30 flex justify-center w-full max-w-md">


                <div className="w-full rounded-2xl text-center text-white shadow-2xl relative
          bg-gradient-to-br from-[#0f2a44] via-[#123a63] to-[#0a1f33]">

                  {/* WHITE BORDER */}
                  <div className="absolute inset-0 rounded-2xl border-[10px] border-white pointer-events-none" />
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/40 pointer-events-none" />

                  <div className="relative py-8 sm:py-10 px-6">
                    <p className="text-[24px] sm:text-[24px] font-medium opacity-90">
                      Matched Volume
                    </p>

                    <p className="text-[28px] sm:text-[32px] lg:text-[36px] font-extrabold">
                      {userData?.matchedVolume ?? "0 "}
                      <span className="ml-1 text-[14px] sm:text-[15px] font-semibold opacity-90">
                        GBK
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* ===== BETA CARD ===== */}
              <div className="relative z-10 lg:-translate-y-[50px]">

                {/* <div className="relative z-10 -translate-y-[50px]"> */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                  <div className="relative h-14 flex items-center px-4 text-white text-[14px] font-semibold
            bg-gradient-to-r from-[#2fa36b] to-[#4cd18a]">
                    GBK Builder Beta
                    <div className="absolute bottom-[-8px] left-0 w-full h-[16px] bg-white rounded-t-[100%]" />
                  </div>

                  <div className="p-4 text-center">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-[15px] font-medium text-[#6b7a90] whitespace-nowrap">
                        Team Volume
                      </p>
                      <div className="flex-1 h-[1px] bg-[#dbe4f2]" />
                    </div>

                    <div className="mt-2 py-2 rounded-md text-white text-[16px] lg:text-[24px] font-bold
              bg-gradient-to-r from-[#2fa36b] to-[#4cd18a]">
                      {userData?.betaVolume ?? "0 "} <span className="text-[13px] font-semibold opacity-90"></span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
    </>
  )
}

export default MainStrip