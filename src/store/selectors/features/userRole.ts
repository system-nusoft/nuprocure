import { createSelector } from 'reselect';

const userRolesSelector = (state: TReduxState) => state.features.userRole;

export const getBaseUrl = createSelector(
  userRolesSelector,
  (app) => app.baseUrl
);

export const getUserRolesData = createSelector(
  userRolesSelector,
  (app) => app.apiStatus.data
);

export const getUserRolesState = createSelector(
  userRolesSelector,
  (app) => app.userRoleState
);

export const getUserRolesLoading = createSelector(
  getUserRolesState,
  (state) => state.isLoading
);
