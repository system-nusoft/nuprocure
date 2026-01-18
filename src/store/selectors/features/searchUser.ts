import { createSelector } from 'reselect';

/**
 *
 * @param state
 */

const searchUserSelector = (state: TReduxState) => state.features.searchUser;

export const getBaseUrl = createSelector(
  searchUserSelector,
  (app) => app.baseUrl
);

export const searchUserData = createSelector(
  searchUserSelector,
  (app) => app.apiStatus.data
);

export const sendInviteData = createSelector(
  searchUserSelector,
  (app) => app.sendIntiveApiStatus.data
);

export const sendInviteState = createSelector(
  searchUserSelector,
  (app) => app.sendIntiveState
);

export const searchUserState = createSelector(
  searchUserSelector,
  (app) => app.searchUserState
);

export const searchUserLoading = createSelector(
  searchUserState,
  (state) => state.isLoading
);

export const getSendInviteLoading = createSelector(
  sendInviteState,
  (state) => state.isLoading
);
