import { createSelector } from 'reselect';

const viewProposalSelector = (state: TReduxState) =>
  state.features.viewProposal;

export const viewBaseUrl = createSelector(
  viewProposalSelector,
  (app) => app.baseUrl
);

export const viewProposalData = createSelector(
  viewProposalSelector,
  (app) => app.apiStatus.data
);

export const viewProposalState = createSelector(
  viewProposalSelector,
  (app) => app.viewProposal
);

export const viewProposalsLoading = createSelector(
  viewProposalState,
  (states) => states.isLoading
);
