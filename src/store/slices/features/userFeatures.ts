import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  userFeaturesState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const userFeaturesSlice = createSlice({
  name: 'userFeatures',
  initialState: INITIAL_STATE,
  reducers: {
    postUserFeatures: (state) => {
      state.userFeaturesState.isLoading = true;
    },
    postUserFeaturesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      userFeaturesState: {
        ...state.userFeaturesState,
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
    postUserFeaturesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      userFeaturesState: {
        ...state.userFeaturesState,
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
  postUserFeatures,
  postUserFeaturesFailure,
  postUserFeaturesSuccess,
} = userFeaturesSlice.actions;
export const userFeaturesReducer = userFeaturesSlice.reducer;
