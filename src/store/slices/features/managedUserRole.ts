import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  managedUserRoleState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const managedUserRoleSlice = createSlice({
  name: 'managedUserRole',
  initialState: INITIAL_STATE,
  reducers: {
    fetchManagedUserRole: (state) => {
      state.managedUserRoleState.isLoading = true;
    },
    fetchManagedUserRoleSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      managedUserRoleState: {
        ...state.managedUserRoleState,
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
    fetchManagedUserRoleFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      managedUserRoleState: {
        ...state.managedUserRoleState,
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
  fetchManagedUserRole,
  fetchManagedUserRoleFailure,
  fetchManagedUserRoleSuccess,
} = managedUserRoleSlice.actions;
export const managedUserRoleReducer = managedUserRoleSlice.reducer;
