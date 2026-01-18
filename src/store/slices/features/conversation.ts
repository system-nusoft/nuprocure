import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  conversationState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
  postApiStatus: {
    statusCode: null,
    statusText: null,
    data: null,
  },
  conversationId: null,
  res: null,
};

export const conversationsSlice = createSlice({
  name: 'conversations',
  initialState: INITIAL_STATE,
  reducers: {
    fetchConversations: (state) => {
      state.conversationState.isLoading = true;
    },
    fetchConversationsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      conversationState: {
        ...state.conversationState,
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
    fetchConversationsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      conversationState: {
        ...state.conversationState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    postConversations: (state) => {
      state.conversationState.isLoading = true;
    },
    postConversationsSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      conversationState: {
        ...state.conversationState,
        error: null,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    postConversationsFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      conversationState: {
        ...state.conversationState,
        error: action.payload?.message,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    setConversationId: (state, action: PayloadAction<any>) => ({
      ...state,
      conversationId: action?.payload,
    }),
    setSocketResponse: (state, action: PayloadAction<any>) => ({
      ...state,
      res: action?.payload,
    }),
  },
});

export const {
  fetchConversations,
  fetchConversationsSuccess,
  fetchConversationsFailure,
  postConversations,
  postConversationsFailure,
  postConversationsSuccess,
  setConversationId,
  setSocketResponse,
} = conversationsSlice.actions;
export const conversationsReducer = conversationsSlice.reducer;
