import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  hideChatState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const hideChatSlice = createSlice({
  name: 'hideChat',
  initialState: INITIAL_STATE,
  reducers: {
    hideChatRequest: (state) => {
      state.hideChatState.isLoading = true;
    },
    hideChatRequestSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      hideChatState: {
        ...state.hideChatState,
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
    hideChatRequestFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      hideChatState: {
        ...state.hideChatState,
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
      hideChatState: {
        ...state.hideChatState,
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
  hideChatRequest,
  hideChatRequestFailure,
  hideChatRequestSuccess,
} = hideChatSlice.actions;
export const hideChatReducer = hideChatSlice.reducer;
