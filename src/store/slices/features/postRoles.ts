import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  postRolesState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const postRolesSlice = createSlice({
  name: 'postRoles',
  initialState: INITIAL_STATE,
  reducers: {
    postRoles: (state) => {
      state.postRolesState.isLoading = true;
    },
    postRolesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      postRolesState: {
        ...state.postRolesState,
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
    postRolesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      postRolesState: {
        ...state.postRolesState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    postDeleteRoles: (state) => {
      state.postRolesState.isLoading = true;
    },
    postDeleteRolesSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      postRolesState: {
        ...state.postRolesState,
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
    postDeleteRolesFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      postRolesState: {
        ...state.postRolesState,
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
  postRoles,
  postRolesFailure,
  postRolesSuccess,
  postDeleteRoles,
  postDeleteRolesFailure,
  postDeleteRolesSuccess,
} = postRolesSlice.actions;
export const postRolesReducer = postRolesSlice.reducer;
