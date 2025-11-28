import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FormData, FormErrors } from "@/@types/RegistrationType";
import secureLocalStorage from "react-secure-storage";

interface ProviderRegistrationState {
    step: number;
    formData: FormData;
    errors: FormErrors;
    isConfirmed: boolean;
    showSuccess: boolean;
    uploadedDocs: any[];
}

const initialState: ProviderRegistrationState = {
    step: 1,
    formData: {},
    errors: {},
    isConfirmed: false,
    showSuccess: false,
    uploadedDocs: [],
};

const providerRegistrationSlice = createSlice({
    name: "providerRegistration",
    initialState,
    reducers: {
        setStep: (state, action: PayloadAction<number>) => {
            state.step = action.payload;
        },
        setFormData: (state, action: PayloadAction<Partial<FormData>>) => {
            state.formData = { ...state.formData, ...action.payload };
        },
        setErrors: (state, action: PayloadAction<FormErrors>) => {
            state.errors = action.payload; 
        },
        setIsConfirmed: (state, action: PayloadAction<boolean>) => {
            state.isConfirmed = action.payload;
        },
        setShowSuccess: (state, action: PayloadAction<boolean>) => {
            state.showSuccess = action.payload;
        },

        setUploadedDocs: (state, action: PayloadAction<any[]>) => {
            state.uploadedDocs = action.payload;
        },

        addUploadedDoc: (state, action: PayloadAction<any>) => {
            state.uploadedDocs.push(action.payload);
        },

        resetRegistration: (state) => {
            state.step = 1;
            state.formData = {};
            state.errors = {};
            state.isConfirmed = false;
            state.showSuccess = false;
            state.uploadedDocs = [];
            secureLocalStorage.clear();
        },
    },
});

export const {
    setStep,
    setFormData,
    setErrors,
    setIsConfirmed,
    setShowSuccess,
    setUploadedDocs,
    addUploadedDoc,
    resetRegistration,
} = providerRegistrationSlice.actions;

export default providerRegistrationSlice.reducer;
