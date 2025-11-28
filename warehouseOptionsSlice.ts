// src/store/slices/warehouseMasterSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { INDIAN_STATES } from "@/lib/states";

interface WarehouseMasterState {
  states: any[];
  sizeRanges: string[];
  units: { name: string; value: string }[];
  pricingModels: { pricingModel: string; typicalFormat: string }[];
  masterId: any;
  masteridforwarehouse: any;
  enableImage?: boolean;
}

const initialState: WarehouseMasterState = {
  states: INDIAN_STATES,   // ✅ directly assigned
  sizeRanges: ["< 1000", "1000 - 5000", "> 5000"],

  units: [
    { name: "Square Meter", value: "m2" },
    { name: "Hectare", value: "ha" },
    { name: "Square Foot", value: "sqft" },
    { name: "Acre", value: "ac" },
    { name: "Square Yard", value: "yd2" },
  ],

  pricingModels: [
    { pricingModel: "Monthly rate per area", typicalFormat: "monthly" },
    { pricingModel: "Annual rate per area", typicalFormat: "annual" },
    { pricingModel: "Daily rate per area", typicalFormat: "daily" },
    { pricingModel: "Week rate per area", typicalFormat: "weekly" },
  ],
  masterId: "",
  masteridforwarehouse: "",
  enableImage: false,
};

const warehouseMasterSlice = createSlice({
  name: "warehouseMaster",
  initialState,
  reducers: {
    // You may keep reducers if you want future updates
    setStates: (state, action) => {
      state.states = action.payload;
    },
    setSizeRanges: (state, action) => {
      state.sizeRanges = action.payload;
    },
    setUnits: (state, action) => {
      state.units = action.payload;
    },
    setPricingModels: (state, action) => {
      state.pricingModels = action.payload;
    },
    setMasterId(state, action) {
      state.masterId = action.payload;
    },
    clearMasterId(state) {
      state.masterId = "";
    },
    setMasterIDForWarehouse(state, action) {
      state.masteridforwarehouse = action.payload;
    },
    clearMasterIDForWarehouse(state) {
      state.masteridforwarehouse = "";
    },
    setEnableImage: (state, action) => {
      state.enableImage = action.payload;
    },
  },
});

export const {
  setStates,
  setSizeRanges,
  setUnits,
  setPricingModels,
  setMasterId,
  clearMasterId,
  setMasterIDForWarehouse,
  clearMasterIDForWarehouse,
  setEnableImage 
} = warehouseMasterSlice.actions;

export default warehouseMasterSlice.reducer;
