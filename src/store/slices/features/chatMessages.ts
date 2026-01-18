import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  chatState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
  apiStatusPost: {
    statusCode: null,
    statusText: null,
    data: null,
  },
};

export const chatSlice = createSlice({
  name: 'chat',
  initialState: INITIAL_STATE,
  reducers: {
    fetchChat: (state) => {
      state.chatState.isLoading = true;
    },
    fetchChatSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      chatState: {
        ...state.chatState,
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
    fetchChatFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      chatState: {
        ...state.chatState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    postMessage: (state) => {
      state.chatState.isLoading = true;
    },
    postMessageSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      chatState: {
        ...state.chatState,
        error: null,
        isLoading: false,
      },
      apiStatusPost: {
        ...state.apiStatusPost,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    postMessageFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      chatState: {
        ...state.chatState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatusPost: {
        ...state.apiStatusPost,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
  },
});

export const {
  fetchChat,
  fetchChatFailure,
  fetchChatSuccess,
  postMessage,
  postMessageFailure,
  postMessageSuccess,
} = chatSlice.actions;
export const chatReducer = chatSlice.reducer;
