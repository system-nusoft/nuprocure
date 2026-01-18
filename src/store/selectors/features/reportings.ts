import { createSelector } from 'reselect';

const reportingsSelector = (state: TReduxState) => state.features.reportings;

export const getBaseUrl = createSelector(
  reportingsSelector,
  (app) => app.baseUrl
);

export const getReportingsData = createSelector(
  reportingsSelector,
  (app) => app.apiStatus.data
);

export const getReporingsState = createSelector(
  reportingsSelector,
  (app) => app.reportingsState
);

export const getReportingsLoading = createSelector(
  getReporingsState,
  (state) => state.isLoading
);
