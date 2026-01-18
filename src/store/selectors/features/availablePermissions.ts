import { createSelector } from 'reselect';

const AvailablePermissionsSelector = (state: TReduxState) =>
  state.features.availablePermissions;

export const getBaseUrl = createSelector(
  AvailablePermissionsSelector,
  (app) => app.baseUrl
);

export const getAvailablePermissionsData = createSelector(
  AvailablePermissionsSelector,
  (app) => app.apiStatus.data
);

export const getAvailablePermissionsState = createSelector(
  AvailablePermissionsSelector,
  (app) => app.availablePermissionsState
);

export const getAvailablePermissionsLoading = createSelector(
  getAvailablePermissionsState,
  (states) => states.isLoading
);
