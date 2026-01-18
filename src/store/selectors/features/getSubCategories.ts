import { createSelector } from 'reselect';

const getSubCategoriesSelector = (state: TReduxState) => state.features.getSubCategories;

export const getBaseUrl = createSelector(
  getSubCategoriesSelector,
  (app) => app.baseUrl
);

export const getSubCategoriesData = createSelector(
  getSubCategoriesSelector,
  (app) => app.apiStatus.data
);

export const getSubCategoriesState = createSelector(
  getSubCategoriesSelector,
  (app) => app.getSubCategories
);

export const getSubCategoriesLoading = createSelector(
  getSubCategoriesState,
  (states) => states.isLoading
);
