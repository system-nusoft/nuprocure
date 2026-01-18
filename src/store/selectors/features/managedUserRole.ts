import { createSelector } from 'reselect';

const managedUserRolesSelector = (state: TReduxState) =>
  state.features.managedUserRole;

export const getBaseUrl = createSelector(
  managedUserRolesSelector,
  (app) => app.baseUrl
);

export const getManagedUserRolesData = createSelector(
  managedUserRolesSelector,
  (app) => app.apiStatus.data
);

export const getManagedUserRolesState = createSelector(
  managedUserRolesSelector,
  (app) => app.managedUserRoleState
);

export const getManagedUserRolesLoading = createSelector(
  getManagedUserRolesState,
  (state) => state.isLoading
);
