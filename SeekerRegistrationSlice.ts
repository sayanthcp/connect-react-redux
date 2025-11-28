import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FormData, FormErrors } from "@/@types/RegistrationType";
import secureLocalStorage from "react-secure-storage";

interface SeekerRegistrationState {
    seekerstep: number;
    seekerFormData: FormData;
    seekererrors: FormErrors;
    seekerisConfirmed: boolean;
    seekershowSuccess: boolean;
    seekerUploadedDocs: any[];
}

const initialState: SeekerRegistrationState = {
    seekerstep: 1,
    seekerFormData: {},
    seekererrors: {},
    seekerisConfirmed: false,
    seekershowSuccess: false,
    seekerUploadedDocs: [],
};

const seekerRegistrationSlice = createSlice({
    name: "seekerRegistration",
    initialState,
    reducers: {
        setSeekerStep: (state, action: PayloadAction<number>) => {
            state.seekerstep = action.payload;
        },
        setSeekerFormData: (state, action: PayloadAction<Partial<FormData>>) => {
            state.seekerFormData = { ...state.seekerFormData, ...action.payload };
        },
        setSeekerErrors: (state, action: PayloadAction<FormErrors>) => {
            state.seekererrors = action.payload;
        },
        setSeekerIsConfirmed: (state, action: PayloadAction<boolean>) => {
            state.seekerisConfirmed = action.payload;
        },
        setSeekerShowSuccess: (state, action: PayloadAction<boolean>) => {
            state.seekershowSuccess = action.payload;
        },
        setSeekerUploadedDocs: (state, action: PayloadAction<any[]>) => {
            state.seekerUploadedDocs = action.payload;
        },
        addSeekerUploadedDoc: (state, action: PayloadAction<any>) => {
            state.seekerUploadedDocs.push(action.payload);
        },

        resetSeekerRegistration: (state) => {
            state.seekerstep = 1;
            state.seekerFormData = {};
            state.seekererrors = {};
            state.seekerisConfirmed = false;
            state.seekershowSuccess = false;
            state.seekerUploadedDocs = [];
            secureLocalStorage.clear();
        },
    },
});

export const {
    setSeekerStep,
    setSeekerFormData,
    setSeekerErrors,
    setSeekerIsConfirmed,
    setSeekerShowSuccess,
    setSeekerUploadedDocs,
    addSeekerUploadedDoc,
    resetSeekerRegistration,
} = seekerRegistrationSlice.actions;

export default seekerRegistrationSlice.reducer;