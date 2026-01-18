import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface state {
  loginState: { isLoading: boolean; error: null | object };
  apiStatus: {
    statusCode: null | number;
    statusText: null | string;
    data: any;
  };
}

const INITIAL_STATE: state = {
  loginState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const loginSlice = createSlice({
  name: 'login',
  initialState: INITIAL_STATE,
  reducers: {
    fetchLoginData: (state) => {
      state.loginState.isLoading = true;
    },
    fetchLoginDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      loginState: {
        ...state.loginState,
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
    fetchLoginDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      loginState: {
        ...state.loginState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: null,
      },
    }),
    fetchLogoutData: (state) => {
      state.loginState.isLoading = true;
    },
    fetchLogoutDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      loginState: {
        ...state.loginState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: null,
      },
    }),
    fetchLogoutDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      loginState: {
        ...state.loginState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    clearLoginData: (state) => ({
      ...state,
      loginState: {
        ...state.loginState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: null,
        statusText: null,
        data: null,
      },
    }),
  },
});

export const {
  fetchLoginData,
  fetchLoginDataSuccess,
  fetchLoginDataFailure,
  fetchLogoutData,
  fetchLogoutDataSuccess,
  fetchLogoutDataFailure,
  clearLoginData,
} = loginSlice.actions;
export const LoginReducer = loginSlice.reducer;
