import { createSelector } from 'reselect';

const managedUserSelector = (state: TReduxState) => state.features.managedUser;

export const getBaseUrl = createSelector(
  managedUserSelector,
  (app) => app.baseUrl
);

export const getManagedUsersData = createSelector(
  managedUserSelector,
  (app) => app.apiStatus.data
);

export const getManagedUsersState = createSelector(
  managedUserSelector,
  (app) => app.managedUser
);

export const getManagedUsersLoading = createSelector(
  getManagedUsersState,
  (states) => states.isLoading
);
