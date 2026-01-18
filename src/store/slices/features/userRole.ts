import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  userRoleState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const userRolesSlice = createSlice({
  name: 'userRoles',
  initialState: INITIAL_STATE,
  reducers: {
    postUserRole: (state) => {
      state.userRoleState.isLoading = true;
    },
    postUserRoleSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      userRoleState: {
        ...state.userRoleState,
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
    postUserRoleFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      userRoleState: {
        ...state.userRoleState,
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

export const { postUserRole, postUserRoleFailure, postUserRoleSuccess } =
  userRolesSlice.actions;
export const userRoleReducer = userRolesSlice.reducer;
