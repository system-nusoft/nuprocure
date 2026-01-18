import { createSelector } from 'reselect';

const proposalCountSelector = (state: TReduxState) =>
  state.features.proposalCount;

export const getBaseUrl = createSelector(
  proposalCountSelector,
  (app) => app.baseUrl
);

export const getProposalCountData = createSelector(
  proposalCountSelector,
  (app) => app.apiStatus.data
);

export const getProposalCountState = createSelector(
  proposalCountSelector,
  (app) => app.proposalCountState
);

export const getProposalCountLoading = createSelector(
  getProposalCountState,
  (state) => state.isLoading
);
