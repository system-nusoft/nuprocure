import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  broadcastState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const broadcastSlice = createSlice({
  name: 'broadcast',
  initialState: INITIAL_STATE,
  reducers: {
    fetchBroadcast: (state) => {
      state.broadcastState.isLoading = true;
    },
    fetchBroadcastSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      broadcastState: {
        ...state.broadcastState,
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
    fetchBroadcastFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      broadcastState: {
        ...state.broadcastState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    clearBroadcast: (state) => ({
      ...state,
      broadcastState: {
        ...state.broadcastState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: null,
        statusText: null,
        data: false,
      },
    }),
  },
});

export const {
  fetchBroadcast,
  fetchBroadcastFailure,
  fetchBroadcastSuccess,
  clearBroadcast,
} = broadcastSlice.actions;
export const broadcastReducer = broadcastSlice.reducer;
