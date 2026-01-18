import { createSelector } from 'reselect';

const getLocationSelector = (state: TReduxState) => state.features.location;

export const getBaseUrl = createSelector(
  getLocationSelector,
  (app) => app.baseUrl
);

export const getLocationData = createSelector(
  getLocationSelector,
  (app) => app.apiStatus.data
);

export const getLocationState = createSelector(
  getLocationSelector,
  (app) => app.locationState
);

export const getLocationLoading = createSelector(
  getLocationState,
  (states) => states.isLoading
);
