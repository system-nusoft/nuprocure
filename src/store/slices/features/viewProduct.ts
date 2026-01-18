import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  viewProduct: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const viewProductSlice = createSlice({
  name: 'viewProduct',
  initialState: INITIAL_STATE,
  reducers: {
    viewProduct: (state) => {
      state.viewProduct.isLoading = true;
    },
    viewProductSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      viewProduct: {
        ...state.viewProduct,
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
    viewProductFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      viewProduct: {
        ...state.viewProduct,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    clearViewProduct: (state) => ({
      ...state,
      viewProduct: {
        ...state.viewProduct,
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
  },
});

export const {
  viewProduct,
  viewProductFailure,
  viewProductSuccess,
  clearViewProduct,
} = viewProductSlice.actions;
export const viewProductReducer = viewProductSlice.reducer;
