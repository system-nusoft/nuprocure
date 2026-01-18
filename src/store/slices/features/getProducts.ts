import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getProducts: {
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

export const getProductsSlice = createSlice({
  name: 'getProducts',
  initialState: INITIAL_STATE,
  reducers: {
    getProducts: (state) => {
      state.getProducts.isLoading = true;
    },
    getProductsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getProducts: {
        ...state.getProducts,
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
    getProductsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getProducts: {
        ...state.getProducts,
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
      state.getProducts.isLoading = true;
    },
    fetchProductListingSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getProducts: {
        ...state.getProducts,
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
      getProducts: {
        ...state.getProducts,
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
  getProducts,
  getProductsFailure,
  getProductsSuccess,
  fetchProductListing,
  fetchProductListingFailure,
  fetchProductListingSuccess,
} = getProductsSlice.actions;
export const getProductsReducer = getProductsSlice.reducer;
