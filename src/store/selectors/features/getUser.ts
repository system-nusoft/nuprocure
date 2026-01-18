import { createSelector } from 'reselect';

/**
 *
 * @param state
 */

const getUserSelector = (state: TReduxState) => state.features.getUser;

export const getBaseUrl = createSelector(getUserSelector, (app) => app.baseUrl);

export const getUserData = createSelector(
  getUserSelector,
  (app) => app.apiStatus.data,
);

export const getUserState = createSelector(
  getUserSelector,
  (app) => app.getUserState,
);

export const getUserLoading = createSelector(
  getUserState,
  (state) => state.isLoading,
);
