import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  availablePermissionsState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const availablePermissionsSlice = createSlice({
  name: 'availablePermissions',
  initialState: INITIAL_STATE,
  reducers: {
    getAvailablePermissions: (state) => {
      state.availablePermissionsState.isLoading = true;
    },
    getAvailablePermissionsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      availablePermissionsState: {
        ...state.availablePermissionsState,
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
    getAvailablePermissionsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      availablePermissionsState: {
        ...state.availablePermissionsState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: false,
      },
    }),
  },
});

export const {
  getAvailablePermissions,
  getAvailablePermissionsFailure,
  getAvailablePermissionsSuccess,
} = availablePermissionsSlice.actions;
export const availablePermissionsReducer = availablePermissionsSlice.reducer;
