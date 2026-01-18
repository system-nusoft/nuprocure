import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  viewProposal: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const viewProposalSlice = createSlice({
  name: 'viewProposal',
  initialState: INITIAL_STATE,
  reducers: {
    viewProposal: (state) => {
      state.viewProposal.isLoading = true;
    },
    viewProposalSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      viewProposal: {
        ...state.viewProposal,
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
    clearProposalData: (state) => ({
        ...state,
        viewProposal: {
            ...state.viewProposal,
            isLoading: false,
            error: null,
        },
        apiStatus: {
            ...state.apiStatus,
            statusCode: null,
            statusText: null,
            data: false,
        },
        }),
    viewProposalFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      viewProposal: {
        ...state.viewProposal,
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
  viewProposal,
  viewProposalFailure,
  viewProposalSuccess,
  clearProposalData,
} = viewProposalSlice.actions;
export const viewProposalReducer = viewProposalSlice.reducer;
