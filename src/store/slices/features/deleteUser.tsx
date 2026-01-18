import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  deleteUserState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
  },
};

export const deleteUserSlice = createSlice({
  name: 'deleteUser',
  initialState: INITIAL_STATE,
  reducers: {
    putdeleteUser: (state) => {
      state.deleteUserState.isLoading = true;
    },
    deleteUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      deleteUserState: {
        ...state.deleteUserState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    deleteUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      deleteUserState: {
        ...state.deleteUserState,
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

export const { putdeleteUser, deleteUserSuccess, deleteUserFailure } =
  deleteUserSlice.actions;
export const deleteUserReducer = deleteUserSlice.reducer;
