import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  getSubCategories: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const getSubCategoriesSlice = createSlice({
  name: 'getSubCategories',
  initialState: INITIAL_STATE,
  reducers: {
    getSubCategories: (state) => {
      state.getSubCategories.isLoading = true;
    },
    getSubCategoriesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      getSubCategories: {
        ...state.getSubCategories,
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
    getSubCategoriesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      getSubCategories: {
        ...state.getSubCategories,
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
  getSubCategories,
  getSubCategoriesFailure,
  getSubCategoriesSuccess,
} = getSubCategoriesSlice.actions;
export const getSubCategoriesReducer = getSubCategoriesSlice.reducer;
