import { createSelector } from 'reselect';

const rolesSelector = (state: TReduxState) => state.features.roles;


export const getBaseUrl = createSelector(rolesSelector, (app) => app.baseUrl);

export const getRolesData = createSelector(
  rolesSelector,
  (app) => app.apiStatus.data,
);

export const getRolesState = createSelector(
  rolesSelector,
  (app) => app.rolesState,
);

export const getRolesLoading = createSelector(
  getRolesState,
  (state) => state.isLoading,
);
