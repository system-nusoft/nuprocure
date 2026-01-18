import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  forgetPassword: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const forgetPasswordSlice = createSlice({
  name: 'forgetPassword',
  initialState: INITIAL_STATE,
  reducers: {
    fetchForgetPassword: (state) => {
      state.forgetPassword.isLoading = true;
    },
    fetchForgetPasswordSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      forgetPassword: {
        ...state.forgetPassword,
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
    fetchForgetPasswordFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      forgetPassword: {
        ...state.forgetPassword,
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
  fetchForgetPassword,
  fetchForgetPasswordSuccess,
  fetchForgetPasswordFailure,
} = forgetPasswordSlice.actions;
export const forgetPasswordReducer = forgetPasswordSlice.reducer;
