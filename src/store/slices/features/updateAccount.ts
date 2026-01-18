import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  updateAccountState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const updateAccountSlice = createSlice({
  name: 'updateAccount',
  initialState: INITIAL_STATE,
  reducers: {
    fetchUpdateAccountData: (state) => {
      state.updateAccountState.isLoading = true;
    },
    fetchUpdateAccountDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      updateAccountState: {
        ...state.updateAccountState,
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
    fetchUpdateAccountDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      updateAccountState: {
        ...state.updateAccountState,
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

export const { fetchUpdateAccountData, fetchUpdateAccountDataSuccess, fetchUpdateAccountDataFailure } =
updateAccountSlice.actions;
export const updateAccountReducer = updateAccountSlice.reducer;
