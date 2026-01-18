import { createSelector } from 'reselect';

const SupplierListSelector = (state: TReduxState) =>
  state.features.supplierList;

export const getBaseUrl = createSelector(
  SupplierListSelector,
  (app) => app.baseUrl,
);

export const getSupplierListData = createSelector(
  SupplierListSelector,
  (app) => app.apiStatus.data,
);

export const getSupplierListState = createSelector(
  SupplierListSelector,
  (app) => app.supplierState,
);

export const getSupplierLoading = createSelector(
  getSupplierListState,
  (states) => states.isLoading,
);
