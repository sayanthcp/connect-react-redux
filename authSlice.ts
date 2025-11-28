import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import secureLocalStorage from "react-secure-storage";

interface AuthState {
    accessToken: string | null;
    tenantId: any;
    userId: any;
    userType: any;
    userStatus: any;
    userName: string | null;
    KeycloakId?: string | null;
}

const initialState: AuthState = {
    accessToken: secureLocalStorage.getItem("accessToken") as string | null,
    tenantId: secureLocalStorage.getItem("tenantId") as any | null,
    userId: secureLocalStorage.getItem("userId") as any | null,
    userType: secureLocalStorage.getItem("userType") as any | null,
    userStatus: secureLocalStorage.getItem("userStatus") as any | null,
    userName: secureLocalStorage.getItem("userName") as string | null,
    KeycloakId: secureLocalStorage.getItem("keycloakUserId") as string | null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAccessToken: (state, action: PayloadAction<string>) => {
            state.accessToken = action.payload;
            secureLocalStorage.setItem("accessToken", action.payload);
        },
        setTenantId: (state, action: PayloadAction<string>) => {
            state.tenantId = action.payload;
            secureLocalStorage.setItem("tenantId", action.payload);
        },
        setUserId: (state, action: PayloadAction<string>) => {
            state.userId = action.payload;
            secureLocalStorage.setItem("userId", action.payload);
        },
        setUserType: (state, action: PayloadAction<any>) => {
            state.userType = action.payload;
            secureLocalStorage.setItem("userType", action.payload);
        },
        setUserStatus: (state, action: PayloadAction<any>) => {
            state.userStatus = action.payload;
            secureLocalStorage.setItem("userStatus", action.payload);
        },
        setUserName: (state, action: PayloadAction<any>) => {
            state.userName = action.payload;
            secureLocalStorage.setItem("userName", action.payload);
        },
        setKeycloakId: (state, action: PayloadAction<string>) => {
            state.KeycloakId = action.payload;
            secureLocalStorage.setItem("keycloakUserId", action.payload);
        },
        clearAccessToken: (state) => {
            state.accessToken = null;
            secureLocalStorage.removeItem("accessToken");
        },
    },
});

export const { setAccessToken, clearAccessToken, setTenantId, setUserId, setUserType, setUserStatus, setUserName, setKeycloakId } = authSlice.actions;
export default authSlice.reducer;
