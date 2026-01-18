import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  proposalState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
  postApiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const ProposalSlice = createSlice({
  name: 'proposal',
  initialState: INITIAL_STATE,
  reducers: {
    fetchProposalData: (state) => {
      state.proposalState.isLoading = true;
    },
    fetchProposalDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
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
    fetchProposalDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    postProposalData: (state) => {
      state.proposalState.isLoading = true;
    },
    postProposalDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: null,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    postProposalDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: action.payload?.message,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    deleteProposal: (state) => {
      state.proposalState.isLoading = true;
    },
    deleteProposalSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: null,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    deleteProposalFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: action.payload?.message,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    patchStatus: (state) => {
      state.proposalState.isLoading = true;
    },
    patchStatusSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: null,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    patchStatusFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: action.payload?.message,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    putProposalData: (state) => {
      state.proposalState.isLoading = true;
    },
    putProposalDataSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: null,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    putProposalDataFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      proposalState: {
        ...state.proposalState,
        error: action.payload?.message,
        isLoading: false,
      },
      postApiStatus: {
        ...state.postApiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
  },
});
export const {
  fetchProposalData,
  fetchProposalDataFailure,
  fetchProposalDataSuccess,
  postProposalData,
  postProposalDataFailure,
  postProposalDataSuccess,
  deleteProposal,
  deleteProposalFailure,
  deleteProposalSuccess,
  patchStatus,
  patchStatusFailure,
  patchStatusSuccess,
  putProposalData,
  putProposalDataFailure,
  putProposalDataSuccess,
} = ProposalSlice.actions;
export const ProposalReducer = ProposalSlice.reducer;
