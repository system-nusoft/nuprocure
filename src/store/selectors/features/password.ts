import { createSelector } from 'reselect';

const passowrdSelector = (state: TReduxState) => state.features.password;

export const getBaseUrl = createSelector(
  passowrdSelector,
  (app) => app.baseUrl
);

export const getPasswordtData = createSelector(
  passowrdSelector,
  (app) => app.apiStatus.data
);

export const getPasswordState = createSelector(
  passowrdSelector,
  (app) => app.passwordState
);

export const getPasswordLoading = createSelector(
  getPasswordState,
  (states) => states.isLoading
);