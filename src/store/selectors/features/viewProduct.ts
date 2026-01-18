import { createSelector } from 'reselect';

const viewProductSelector = (state: TReduxState) => state.features.viewProduct;

export const viewBaseUrl = createSelector(
  viewProductSelector,
  (app) => app.baseUrl
);

export const viewProductData = createSelector(
  viewProductSelector,
  (app) => app.apiStatus.data
);

export const viewProductState = createSelector(
  viewProductSelector,
  (app) => app.viewProduct
);

export const viewProductsLoading = createSelector(
  viewProductState,
  (states) => states.isLoading
);
