import { createSelector } from 'reselect';

const userStatusSelector = (state: TReduxState) => state.features.userStatus;

export const getBaseUrl = createSelector(
  userStatusSelector,
  (app) => app.baseUrl,
);

export const userStatusData = createSelector(
  userStatusSelector,
  (app) => app.apiStatus.data,
);

export const userStatusState = createSelector(
  userStatusSelector,
  (app) => app.userStatusState,
);

export const getStatusLoading = createSelector(
  userStatusState,
  (states) => states.isLoading,
);
