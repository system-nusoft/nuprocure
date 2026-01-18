import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  rolesState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const rolesSlice = createSlice({
  name: 'roles',
  initialState: INITIAL_STATE,
  reducers: {
    fetchRoles: (state) => {
      state.rolesState.isLoading = true;
    },
    fetchRolesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      rolesState: {
        ...state.rolesState,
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
    fetchRolesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      rolesState: {
        ...state.rolesState,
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

export const { fetchRoles, fetchRolesFailure, fetchRolesSuccess } =
  rolesSlice.actions;
export const rolesReducer = rolesSlice.reducer;
