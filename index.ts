import { configureStore } from "@reduxjs/toolkit";
import ProviderRegistrationReducer from "./ProviderRegistrationSlice";
import SeekerRegistrationReducer from "./SeekerRegistrationSlice";
import warehouseOptionsReducer from "./warehouseOptionsSlice"
import authReducer from "./authSlice";
import ProfileimageReducer from "@/redux/store/profileSlice";


export const store = configureStore({
  reducer: {
    providerRegistration: ProviderRegistrationReducer,
    seekerRegistration: SeekerRegistrationReducer,
    AuthRegistration: authReducer,
    warehouseOptions: warehouseOptionsReducer,
    profileimage : ProfileimageReducer
  },
});

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
