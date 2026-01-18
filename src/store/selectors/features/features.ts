import { createSelector } from 'reselect';

const featureSelector = (state: TReduxState) => state.features.features;

export const getBaseUrl = createSelector(featureSelector, (app) => app.baseUrl);

export const getFeatureData = createSelector(
  featureSelector,
  (app) => app.apiStatus.data
);

export const getFeatureState = createSelector(
  featureSelector,
  (app) => app.fetchfeaturesState
);

export const getFeatureLoading = createSelector(
  getFeatureState,
  (state) => state.isLoading
);
