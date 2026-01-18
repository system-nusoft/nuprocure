import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  buyerState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const buyerSlice = createSlice({
  name: 'buyer',
  initialState: INITIAL_STATE,
  reducers: {
    fetchBuyerData: (state) => {
      state.buyerState.isLoading = true;
    },
    fetchBuyerDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      buyerState: {
        ...state.buyerState,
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
    fetchBuyerDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      buyerState: {
        ...state.buyerState,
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

export const { fetchBuyerData, fetchBuyerDataSuccess, fetchBuyerDataFailure } =
  buyerSlice.actions;
export const buyerReducer = buyerSlice.reducer;
