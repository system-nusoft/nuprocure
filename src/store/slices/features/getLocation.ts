import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  locationState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
};

export const locationSlice = createSlice({
  name: 'location',
  initialState: INITIAL_STATE,
  reducers: {
    getLocation: (state) => {
      state.locationState.isLoading = true;
    },
    getLocationSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      locationState: {
        ...state.locationState,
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
    getLocationFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      locationState: {
        ...state.locationState,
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

export const { getLocation, getLocationSuccess, getLocationFailure } =
  locationSlice.actions;
export const locationReducer = locationSlice.reducer;
