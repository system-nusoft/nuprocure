import { createSelector } from 'reselect';

const BuyerListSelector = (state: TReduxState) => state.features.buyerList;

export const getBaseUrl = createSelector(
  BuyerListSelector,
  (app) => app.baseUrl,
);

export const getBuyerListData = createSelector(
  BuyerListSelector,
  (app) => app.apiStatus.data,
);

export const getBuyerListState = createSelector(
  BuyerListSelector,
  (app) => app.buyerState,
);

export const getBuyerLoading = createSelector(
  getBuyerListState,
  (states) => states.isLoading,
);
