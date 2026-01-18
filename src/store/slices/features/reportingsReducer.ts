import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  reportingsState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const reportingsSlice = createSlice({
  name: 'reportings',
  initialState: INITIAL_STATE,
  reducers: {
    fetchReportings: (state) => {
      state.reportingsState.isLoading = true;
    },
    fetchReportingsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      reportingsState: {
        ...state.reportingsState,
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
    fetchReportingsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      reportingsState: {
        ...state.reportingsState,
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
  fetchReportings,
  fetchReportingsFailure,
  fetchReportingsSuccess,
} = reportingsSlice.actions;
export const reportingsReducer = reportingsSlice.reducer;
