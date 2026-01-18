import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  userStatusState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const userStatusSlice = createSlice({
  name: 'status',
  initialState: INITIAL_STATE,
  reducers: {
    patchUserStatus: (state) => {
      state.userStatusState.isLoading = true;
    },
    patchUserStatusSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      userStatusState: {
        ...state.userStatusState,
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
    patchUserStatusFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      userStatusState: {
        ...state.userStatusState,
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
  patchUserStatus,
  patchUserStatusSuccess,
  patchUserStatusFailure,
} = userStatusSlice.actions;
export const userStatusReducer = userStatusSlice.reducer;
