import { createSelector } from 'reselect';

const userFeaturesSelector = (state: TReduxState) =>
  state.features.userFeatures;

export const getBaseUrl = createSelector(
  userFeaturesSelector,
  (app) => app.baseUrl
);

export const getuserFeaturesData = createSelector(
  userFeaturesSelector,
  (app) => app.apiStatus.data
);

export const getuserFeaturesState = createSelector(
  userFeaturesSelector,
  (app) => app.userFeaturesState
);

export const getuserFeaturesLoading = createSelector(
  getuserFeaturesState,
  (states) => states.isLoading
);
