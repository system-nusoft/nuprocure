import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  addUser: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const addUserSlice = createSlice({
  name: 'addUser',
  initialState: INITIAL_STATE,
  reducers: {
    fetchAddUser: (state) => {
      state.addUser.isLoading = true;
    },
    fetchAddUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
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
    fetchAddUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    fetchDeleteManagedUser: (state) => {
      state.addUser.isLoading = true;
    },
    fetchDeleteManagedUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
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
    fetchDeleteManagedUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    putAddUser: (state) => {
      state.addUser.isLoading = true;
    },
    putAddUserSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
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
    putAddUserFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      addUser: {
        ...state.addUser,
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
  fetchAddUser,
  fetchAddUserFailure,
  fetchAddUserSuccess,
  fetchDeleteManagedUser,
  fetchDeleteManagedUserFailure,
  fetchDeleteManagedUserSuccess,
  putAddUser,
  putAddUserSuccess,
  putAddUserFailure,
} = addUserSlice.actions;
export const addUserReducer = addUserSlice.reducer;
