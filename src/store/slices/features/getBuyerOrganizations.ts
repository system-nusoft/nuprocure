import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getBuyerOrganizations: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
  apiProductListingStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const getBuyerOrganizationsSlice = createSlice({
  name: 'getBuyerOrganizations',
  initialState: INITIAL_STATE,
  reducers: {
    getBuyerOrganizations: (state) => {
      state.getBuyerOrganizations.isLoading = true;
    },
    getBuyerOrganizationsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getBuyerOrganizations: {
        ...state.getBuyerOrganizations,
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
    clearBuyerOrganization: (state) => ({
      ...state,
      getBuyerOrganizations: {
        ...state.getBuyerOrganizations,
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
    getBuyerOrganizationsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getBuyerOrganizations: {
        ...state.getBuyerOrganizations,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    fetchProductListing: (state) => {
      state.getBuyerOrganizations.isLoading = true;
    },
    fetchProductListingSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getBuyerOrganizations: {
        ...state.getBuyerOrganizations,
        error: null,
        isLoading: false,
      },
      apiProductListingStatus: {
        ...state.apiProductListingStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    fetchProductListingFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getBuyerOrganizations: {
        ...state.getBuyerOrganizations,
        error: action.payload?.message,
        isLoading: false,
      },
      apiProductListingStatus: {
        ...state.apiProductListingStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
  },
});

export const {
  getBuyerOrganizations,
  getBuyerOrganizationsFailure,
  getBuyerOrganizationsSuccess,
  fetchProductListing,
  fetchProductListingFailure,
  fetchProductListingSuccess,
  clearBuyerOrganization,
} = getBuyerOrganizationsSlice.actions;
export const getBuyerOrganizationsReducer = getBuyerOrganizationsSlice.reducer;
