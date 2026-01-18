import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  passwordState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const passwordSlice = createSlice({
  name: 'password',
  initialState: INITIAL_STATE,
  reducers: {
    fetchChangePassword: (state) => {
      state.passwordState.isLoading = true;
    },
    fetchChangePasswordSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      passwordState: {
        ...state.passwordState,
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
    fetchChangePasswordFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      passwordState: {
        ...state.passwordState,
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
  fetchChangePassword,
  fetchChangePasswordFailure,
  fetchChangePasswordSuccess,
} = passwordSlice.actions;
export const passwordReducer = passwordSlice.reducer;