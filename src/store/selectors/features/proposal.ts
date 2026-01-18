import { createSelector } from 'reselect';

const proposalSelector = (state: TReduxState) => state.features.Proposal;

export const getBaseUrl = createSelector(
  proposalSelector,
  (app) => app.baseUrl
);

export const getProposalData = createSelector(
  proposalSelector,
  (app) => app.apiStatus.data
);

export const getPostProposalData = createSelector(
  proposalSelector,
  (app) => app.postApiStatus.data
);

export const getProposalState = createSelector(
  proposalSelector,
  (app) => app.proposalState
);

export const getProposalLoading = createSelector(
  getProposalState,
  (state) => state.isLoading
);
