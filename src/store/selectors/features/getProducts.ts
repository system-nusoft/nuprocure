import { createSelector } from 'reselect';

const getProductsSelector = (state: TReduxState) => state.features.getProducts;

export const getBaseUrl = createSelector(
  getProductsSelector,
  (app) => app.baseUrl
);

export const getProductsData = createSelector(
  getProductsSelector,
  (app) => app.apiStatus.data
);

export const getProductsListingData = createSelector(
  getProductsSelector,
  (app) => app.apiProductListingStatus.data
);

export const getProductsState = createSelector(
  getProductsSelector,
  (app) => app.getProducts
);

export const getProductsLoading = createSelector(
  getProductsState,
  (states) => states.isLoading
);
