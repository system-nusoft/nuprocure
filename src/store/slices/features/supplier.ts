import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  supplierState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const supplierSlice = createSlice({
  name: 'supplier',
  initialState: INITIAL_STATE,
  reducers: {
    fetchSupplierData: (state) => {
      state.supplierState.isLoading = true;
    },
    fetchSupplierDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      supplierState: {
        ...state.supplierState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    fetchSupplierDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      supplierState: {
        ...state.supplierState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
  },
});

export const {
  fetchSupplierData,
  fetchSupplierDataSuccess,
  fetchSupplierDataFailure,
} = supplierSlice.actions;
export const suppliserReducer = supplierSlice.reducer;
