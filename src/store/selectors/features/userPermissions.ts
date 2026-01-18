import { createSelector } from 'reselect';

const userPermissionSelector = (state: TReduxState) =>
  state.features.userPermission;

export const getBaseUrl = createSelector(
  userPermissionSelector,
  (app) => app.baseUrl
);

export const getUserPermissionData = createSelector(
  userPermissionSelector,
  (app) => app.apiStatus.data
);

export const getUserPermissionState = createSelector(
  userPermissionSelector,
  (app) => app.userPermissionState
);

export const getUserPermissionLoading = createSelector(
  getUserPermissionState,
  (states) => states.isLoading
);
