import { createSelector } from 'reselect';

const getOrganizationSelector = (state: TReduxState) => state.features.getOrganization;

export const getBaseUrl = createSelector(
  getOrganizationSelector,
  (app) => app.baseUrl,
);

export const getOrganizationData = createSelector(
  getOrganizationSelector,
  (app) => app.apiStatus.data,
);

export const getOrganizationState = createSelector(
  getOrganizationSelector,
  (app) => app.getOrganizationState,
);

export const getOrganizationLoading = createSelector(
  getOrganizationState,
  (states) => states.isLoading,
);
