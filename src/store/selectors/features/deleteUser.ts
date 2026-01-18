import { createSelector } from 'reselect';

const deleteUserSelector = (state: TReduxState) => state.features.deleteUser;

export const getBaseUrl = createSelector(
  deleteUserSelector,
  (app) => app.baseUrl,
);

export const getDeleteUserState = createSelector(
  deleteUserSelector,
  (app) => app.deleteUserState,
);

export const getDeleteUserLoading = createSelector(
  getDeleteUserState,
  (states) => states.isLoading,
);
