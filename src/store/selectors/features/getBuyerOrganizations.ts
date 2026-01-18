import { createSelector } from 'reselect';

const getBuyerOrganizationsSelector = (state: TReduxState) => state.features.getBuyerOrganizations;

export const getBaseUrl = createSelector(
  getBuyerOrganizationsSelector,
  (app) => app.baseUrl
);

export const getBuyerOrganizationsData = createSelector(
  getBuyerOrganizationsSelector,
  (app) => app.apiStatus.data
);

export const getBuyerOrganizationsListingData = createSelector(
  getBuyerOrganizationsSelector,
  (app) => app.apiProductListingStatus.data
);

export const getBuyerOrganizationsState = createSelector(
  getBuyerOrganizationsSelector,
  (app) => app.getBuyerOrganizations
);

export const getBuyerOrganizationsLoading = createSelector(
  getBuyerOrganizationsState,
  (states) => states.isLoading
);
