import { createSelector } from 'reselect';

const postRolesSelector = (state: TReduxState) => state.features.postRoles;

export const getBaseUrl = createSelector(
  postRolesSelector,
  (app) => app.baseUrl
);

export const getPostRolesData = createSelector(
  postRolesSelector,
  (app) => app.apiStatus.data
);

export const getPostRolesState = createSelector(
  postRolesSelector,
  (app) => app.postRolesState
);

export const getPostRolesLoading = createSelector(
  getPostRolesState,
  (state) => state.isLoading
);
