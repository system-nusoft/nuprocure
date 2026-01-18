import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  addProduct: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const addProductSlice = createSlice({
  name: 'addProduct',
  initialState: INITIAL_STATE,
  reducers: {
    fetchAddProduct: (state) => {
      state.addProduct.isLoading = true;
    },
    fetchAddProductSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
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
    fetchAddProductFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    deleteProduct: (state) => {
      state.addProduct.isLoading = true;
    },
    deleteProductSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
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
    deleteProductFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    putAddProduct: (state) => {
      state.addProduct.isLoading = true;
    },
    putAddProductSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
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
    putAddProductFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addProduct: {
        ...state.addProduct,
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
  fetchAddProduct,
  fetchAddProductFailure,
  fetchAddProductSuccess,
  deleteProduct,
  deleteProductFailure,
  deleteProductSuccess,
  putAddProduct,
  putAddProductSuccess,
  putAddProductFailure,
} = addProductSlice.actions;
export const addProductReducer = addProductSlice.reducer;
