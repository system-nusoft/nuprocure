import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  proposalCountState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const proposalCountSlice = createSlice({
  name: 'proposalCount',
  initialState: INITIAL_STATE,
  reducers: {
    fetchProposalCount: (state) => {
      state.proposalCountState.isLoading = true;
    },
    fetchProposalCountSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalCountState: {
        ...state.proposalCountState,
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
    fetchProposalCountFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalCountState: {
        ...state.proposalCountState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    clearProposalCount: (state) => ({
      ...state,
      proposalCountState: {
        ...state.proposalCountState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,

        data: false,
      },
    }),
  },
});

export const {
  fetchProposalCountSuccess,
  fetchProposalCountFailure,
  fetchProposalCount,
  clearProposalCount,
} = proposalCountSlice.actions;
export const proposalCountReducer = proposalCountSlice.reducer;
