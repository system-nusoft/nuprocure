import { createSelector } from 'reselect';

/**
 *
 * @param state
 */

const adminDashboardSelector = (state: TReduxState) =>
  state.features.adminDashboard;

export const getBaseUrl = createSelector(
  adminDashboardSelector,
  (app) => app.baseUrl,
);

export const getAdminDashboardCount = createSelector(
  adminDashboardSelector,
  (app) => app.apiStatus.data,
);

export const getAdminDashboardState = createSelector(
  adminDashboardSelector,
  (app) => app.adminDashboardState,
);

export const adminDashboardLoading = createSelector(
  getAdminDashboardState,
  (states) => states.isLoading,
);
