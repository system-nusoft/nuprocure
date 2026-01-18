import { createSelector } from 'reselect';

const loggedInUserSelector = (state: TReduxState) => state.features.loggedUser;

export const getBaseUrl = createSelector(
  loggedInUserSelector,
  (app) => app.baseUrl
);

export const getLoggedUserData = createSelector(
  loggedInUserSelector,
  (app) => app.apiStatus.data
);

export const getLoggedInUserState = createSelector(
  loggedInUserSelector,
  (app) => app.loggedUserState
);

export const getLoggedInUserLoading = createSelector(
  getLoggedInUserState,
  (states) => states.isLoading
);
