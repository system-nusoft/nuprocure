import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  organizationState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const organizationSlice = createSlice({
  name: 'organization',
  initialState: INITIAL_STATE,
  reducers: {
    postOrganization: (state) => {
      state.organizationState.isLoading = true;
    },
    postOrganizationSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      organizationState: {
        ...state.organizationState,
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
    clearOrganization:(state)=>({
      ...state,
      organizationState: {
        ...state.organizationState,
        isLoading: false,
        error: null,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: null,
        statusText:  null,
        data:false
      },
    }),
    postOrganizationFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      organizationState: {
        ...state.organizationState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data:false
      },
    }),
  },
});

export const { postOrganization, postOrganizationSuccess, postOrganizationFailure,clearOrganization } =
  organizationSlice.actions;
export const organizationReducer = organizationSlice.reducer;
