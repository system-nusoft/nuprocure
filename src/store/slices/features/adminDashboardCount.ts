import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  adminDashboardState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const adminDashboardSlice = createSlice({
  name: 'adminDashboard',
  initialState: INITIAL_STATE,
  reducers: {
    fetchAdminDashboardData: (state) => {
      state.adminDashboardState.isLoading = true;
    },
    fetchAdminDashboardSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      adminDashboardState: {
        ...state.adminDashboardState,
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
    fetchAdminDashboardFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      adminDashboardState: {
        ...state.adminDashboardState,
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
  fetchAdminDashboardData,
  fetchAdminDashboardSuccess,
  fetchAdminDashboardFailure,
} = adminDashboardSlice.actions;
export const adminDashboardReducer = adminDashboardSlice.reducer;
