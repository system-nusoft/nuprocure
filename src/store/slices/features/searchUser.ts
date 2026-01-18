import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  searchUserState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
  sendIntiveState: {
    isLoading: false,
    error: null,
  },
  sendIntiveApiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
};

export const searchUserSlice = createSlice({
  name: 'searchUser',
  initialState: INITIAL_STATE,
  reducers: {
    fetchSearchUser: (state) => {
      state.searchUserState.isLoading = true;
    },
    searchUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      searchUserState: {
        ...state.searchUserState,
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
    clearSearchUser: (state) => ({
      ...state,
      searchUserState: {
        ...state.searchUserState,
        isLoading: false,
        error: null,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: null,
        statusText: null,
        data: null,
      },
    }),
    searchUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      searchUserState: {
        ...state.searchUserState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    fetchSendInvite: (state) => {
      state.sendIntiveState.isLoading = true;
    },
    fetchSendInviteSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      sendIntiveState: {
        ...state.sendIntiveState,
        error: null,
        isLoading: false,
      },
      sendIntiveApiStatus: {
        ...state.sendIntiveApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    fetchSendInviteFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      sendIntiveState: {
        ...state.sendIntiveState,
        error: action.payload?.message,
        isLoading: false,
      },
      sendIntiveApiStatus: {
        ...state.sendIntiveApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
  },
});

export const {
  fetchSearchUser,
  searchUserSuccess,
  searchUserFailure,
  fetchSendInvite,
  fetchSendInviteFailure,
  fetchSendInviteSuccess,
  clearSearchUser,
} = searchUserSlice.actions;
export const searchUserReducer = searchUserSlice.reducer;
