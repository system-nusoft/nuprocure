import { createSelector } from 'reselect';

const organizationSelector = (state: TReduxState) => state.features.organization;

export const getBaseUrl = createSelector(
  organizationSelector,
  (app) => app.baseUrl,
);

export const postOrganizationData = createSelector(
  organizationSelector,
  (app) => app.apiStatus.data,
);

export const postOrganizationState = createSelector(
  organizationSelector,
  (app) => app.organizationState,
);

export const postOrganizationLoading = createSelector(
  postOrganizationState,
  (states) => states.isLoading,
);
