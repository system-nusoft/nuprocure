import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getOrganizationState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const getOrganizationSlice = createSlice({
  name: 'getOrganization',
  initialState: INITIAL_STATE,
  reducers: {
    getOrganization: (state) => {
      state.getOrganizationState.isLoading = true;
    },
    getOrganizationSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getOrganizationState: {
        ...state.getOrganizationState,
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
    getOrganizationFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getOrganizationState: {
        ...state.getOrganizationState,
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
  getOrganization,
  getOrganizationSuccess,
  getOrganizationFailure,
} = getOrganizationSlice.actions;
export const getOrganizationReducer = getOrganizationSlice.reducer;
