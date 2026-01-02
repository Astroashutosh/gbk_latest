import { Routes, Route } from "react-router"
import Dashboard from "./user/Dashboard"
import Login from "./Screen/Login"
import PublicRoute from "./routes/PublicRoute";
// import ProtectedRoute from "./routes/ProtectedRoute";
import MainLayout from "./components/layouts/user/MainLayout"
// GBK start
import Partners from "./user/Partners"
import WithdrawCard from "./user/withdrawal/Withdraw"
import BusinessView from "./user/businessView/BusinessView"
import Swap from "./user/swap/Swap"
import SwapHistory from "./user/swap/SwapHistory"
import MatchingIncomeTransactions from "./user/Bonus/MatchingBonus"
import SelfStakingHistory from "./user/Bonus/SelfStaking"
import AllTransactions from "./user/Transactions"
import WithdrawalHistory from "./user/withdrawal/WithdrawalReport"
import Register from "./Screen/Register"
import TeamBusinessView from "./user/businessView/TeamBusinessView";
import PersonalBusinessView from "./user/businessView/PersonalBusinessView";
import Marketplace from "./user/MarketPlace";
import { useState, useLayoutEffect } from "react";
import { useSelector } from "react-redux";

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const showSuccessModal = useSelector(
    (state) => state.showModal.showSuccessModal
  );
  const showErrorModal = useSelector((state) => state.showModal.showErrorModal);
  const msg = useSelector((state) => state.showModal.message);
  return (
    <div className="min-h-screen flex flex-col">
      {/* <Navbar /> */}
      <Routes >

        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
          <Route path="/register/:referralCode" element={<Register />} />
          <Route path="/register" element={<Register />} />

        </Route>

        {/* Protected routes */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Gbk dashboard part start */}
          <Route path="/partners" element={<Partners />} />
          <Route path="/withdraw" element={<WithdrawCard />} />
          <Route path="/withdrawHistory" element={<WithdrawalHistory />} />

          <Route path="/businessView" element={<BusinessView />} />
          <Route path="/teamBusinessView" element={<TeamBusinessView />} />
          <Route path="/personalBusinessView" element={<PersonalBusinessView />} />

          <Route path="/swap" element={<Swap />} />
          <Route path="/swapHistory" element={<SwapHistory />} />
          <Route path="/matchingBonus" element={<MatchingIncomeTransactions />} />
          <Route path="/selfStaking" element={<SelfStakingHistory />} />
          <Route path="/transactions" element={<AllTransactions />} />
          <Route path="/marketplace" element={<Marketplace />} />


        </Route>


      </Routes>
    </div >
  )
}

export default App;