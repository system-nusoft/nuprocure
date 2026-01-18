import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getUserState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
};

export const getUserSlice = createSlice({
  name: 'getUser',
  initialState: INITIAL_STATE,
  reducers: {
    fetchGetUser: (state) => {
      state.getUserState.isLoading = true;
    },
    getUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getUserState: {
        ...state.getUserState,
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
    getUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getUserState: {
        ...state.getUserState,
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

export const { fetchGetUser, getUserSuccess, getUserFailure } =
  getUserSlice.actions;
export const getUserReducer = getUserSlice.reducer;
