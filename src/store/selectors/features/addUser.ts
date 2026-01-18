import { createSelector } from 'reselect';

const addUserSelector = (state: TReduxState) => state.features.addUser;

export const getBaseUrl = createSelector(addUserSelector, (app) => app.baseUrl);

export const getAddUserData = createSelector(
  addUserSelector,
  (app) => app.apiStatus.data
);

export const getAddUserState = createSelector(
  addUserSelector,
  (app) => app.addUser
);

export const getAddUserLoading = createSelector(
  getAddUserState,
  (states) => states.isLoading
);
