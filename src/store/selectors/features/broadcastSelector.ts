import { createSelector } from 'reselect';

const getBroadcastSelector = (state: TReduxState) => state.features.broadcast;

export const getBaseUrl = createSelector(
  getBroadcastSelector,
  (app) => app.baseUrl
);

export const getBroadcastData = createSelector(
  getBroadcastSelector,
  (app) => app.apiStatus.data
);

export const getBroadcastState = createSelector(
  getBroadcastSelector,
  (app) => app.broadcastState
);

export const getBroadcastLoading = createSelector(
  getBroadcastState,
  (states) => states.isLoading
);
