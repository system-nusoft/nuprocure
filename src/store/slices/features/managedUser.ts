import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  managedUser: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const managedUserSlice = createSlice({
  name: 'managedUser',
  initialState: INITIAL_STATE,
  reducers: {
    fetchManagedUser: (state) => {
      state.managedUser.isLoading = true;
    },
    fetchManagedUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      managedUser: {
        ...state.managedUser,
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
    fetchManagedUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      managedUser: {
        ...state.managedUser,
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
  fetchManagedUser,
  fetchManagedUserFailure,
  fetchManagedUserSuccess,
} = managedUserSlice.actions;
export const managedUserReducer = managedUserSlice.reducer;
