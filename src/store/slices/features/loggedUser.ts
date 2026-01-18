import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  loggedUserState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const loggedUserSlice = createSlice({
  name: 'LoggedUser',
  initialState: INITIAL_STATE,
  reducers: {
    fetchLoggedUser: (state) => {
      state.loggedUserState.isLoading = true;
    },
    fetchLoggedUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      loggedUserState: {
        ...state.loggedUserState,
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
    fetchLoggedUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      loggedUserState: {
        ...state.loggedUserState,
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
  fetchLoggedUser,
  fetchLoggedUserFailure,
  fetchLoggedUserSuccess,
} = loggedUserSlice.actions;
export const loggedUserReducer = loggedUserSlice.reducer;
