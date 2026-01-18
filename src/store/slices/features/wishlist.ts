import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  wishlistState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
    postDeleteData: null,
  },
};

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: INITIAL_STATE,
  reducers: {
    fetchWishlist: (state) => {
      state.wishlistState.isLoading = true;
    },
    fetchWishlistSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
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
    updateWishlist: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
      },
      apiStatus: {
        ...state.apiStatus,
        data: action.payload?.data,
      },
    }),
    fetchWishlistFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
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
    postWishlist: (state) => {
      state.wishlistState.isLoading = true;
    },
    postWishlistSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        postDeleteData: action.payload?.data,
      },
    }),
    postWishlistFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        postDeleteData: null,
      },
    }),
    deleteWishlist: (state) => {
      state.wishlistState.isLoading = true;
    },
    deleteWishlistSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        postDeleteData: action.payload?.data,
      },
    }),
    deleteWishlistFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      wishlistState: {
        ...state.wishlistState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        postDeleteData: null,
      },
    }),
  },
});

export const {
  fetchWishlist,
  fetchWishlistFailure,
  fetchWishlistSuccess,
  postWishlist,
  postWishlistFailure,
  postWishlistSuccess,
  deleteWishlist,
  deleteWishlistFailure,
  deleteWishlistSuccess,
  updateWishlist,
} = wishlistSlice.actions;
export const wishlistReducer = wishlistSlice.reducer;
