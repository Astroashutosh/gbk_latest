import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isConnected: false,
  walletAddress: "",
  refresher: false,
  USDTAddress: "0x55d398326f99059fF775485246999027B3197955",
  GbkAddress: "0xdA0638EA374c4c5bF2914E6F4D5B2335dEb8D80D",
  contractAddress: "0x63E166d0177d44D1A0B23D679457f565A2c21079",
  // referrer: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAddress: (state, action) => {
      state.walletAddress = action.payload;
    },
    setConnection: (state, action) => {
      state.isConnected = action.payload;
    },
    refresh: (state, action) => {
      state.refresher = action.payload;
    },
    setReferrer: (state, action) => {
      state.referrer = action.payload;
    },
  },
});

export const { setAddress, setConnection, refresh, setReferrer } =
  userSlice.actions;
export default userSlice.reducer;
