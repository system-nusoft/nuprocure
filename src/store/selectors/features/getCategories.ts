import { createSelector } from 'reselect';

const getCategoriesSelector = (state: TReduxState) => state.features.getCategories;

export const getBaseUrl = createSelector(
  getCategoriesSelector,
  (app) => app.baseUrl
);

export const getCategoriesData = createSelector(
  getCategoriesSelector,
  (app) => app.apiStatus.data
);

export const getCategoriesState = createSelector(
  getCategoriesSelector,
  (app) => app.getCategories
);

export const getCategoriesLoading = createSelector(
  getCategoriesState,
  (states) => states.isLoading
);
