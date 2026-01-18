import { createSelector } from 'reselect';

const addProductSelector = (state: TReduxState) => state.features.addProduct;

export const getBaseUrl = createSelector(addProductSelector, (app) => app.baseUrl);

export const getAddProductData = createSelector(
  addProductSelector,
  (app) => app.apiStatus.data
);

export const getAddProductState = createSelector(
  addProductSelector,
  (app) => app.addProduct
);

export const getAddProductLoading = createSelector(
  getAddProductState,
  (states) => states.isLoading
);
