import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  signupState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const signupSlice = createSlice({
  name: 'signup',
  initialState: INITIAL_STATE,
  reducers: {
    fetchSignup: (state) => {
      state.signupState.isLoading = true;
    },
    fetchSignupSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      signupState: {
        ...state.signupState,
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
    fetchSignupFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      signupState: {
        ...state.signupState,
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

export const { fetchSignup, fetchSignupSuccess, fetchSignupFailure } =
  signupSlice.actions;
export const signupReducer = signupSlice.reducer;
