import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  userPermissionState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const userPermissionSlice = createSlice({
  name: 'userPermission',
  initialState: INITIAL_STATE,
  reducers: {
    fetchUserFeatures: (state) => {
      state.userPermissionState.isLoading = true;
    },
    fetchUserFeaturesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      userPermissionState: {
        ...state.userPermissionState,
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
    fetchUserFeaturesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      userPermissionState: {
        ...state.userPermissionState,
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
  fetchUserFeatures,
  fetchUserFeaturesSuccess,
  fetchUserFeaturesFailure,
} = userPermissionSlice.actions;
export const userPermissionReducer = userPermissionSlice.reducer;
