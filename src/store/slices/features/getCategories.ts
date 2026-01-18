import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getCategories: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const getCategoriesSlice = createSlice({
  name: 'getCategories',
  initialState: INITIAL_STATE,
  reducers: {
    getCategories: (state) => {
      state.getCategories.isLoading = true;
    },
    getCategoriesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getCategories: {
        ...state.getCategories,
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
    getCategoriesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getCategories: {
        ...state.getCategories,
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
  getCategories,
  getCategoriesFailure,
  getCategoriesSuccess,
} = getCategoriesSlice.actions;
export const getCategoriesReducer = getCategoriesSlice.reducer;
