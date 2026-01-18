import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  fetchfeaturesState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const featureSlice = createSlice({
  name: 'features',
  initialState: INITIAL_STATE,
  reducers: {
    fetchfeatures: (state) => {
      state.fetchfeaturesState.isLoading = true;
    },
    fetchfeaturesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      fetchfeaturesState: {
        ...state.fetchfeaturesState,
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
    fetchfeaturesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      fetchfeaturesState: {
        ...state.fetchfeaturesState,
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

export const { fetchfeatures, fetchfeaturesFailure, fetchfeaturesSuccess } =
  featureSlice.actions;
export const featureReducer = featureSlice.reducer;
