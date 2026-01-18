import { createSelector } from 'reselect';

const wishlistSelector = (state: TReduxState) => state.features.wishlist;

export const getBaseUrl = createSelector(
  wishlistSelector,
  (app) => app.baseUrl
);

export const getWistlistData = createSelector(
  wishlistSelector,
  (app) => app.apiStatus.data
);

export const getWistlistPostData = createSelector(
  wishlistSelector,
  (app) => app.apiStatus.postDeleteData
);

export const getWistlistState = createSelector(
  wishlistSelector,
  (app) => app.wishlistState
);

export const getWistlistLoading = createSelector(
  getWistlistState,
  (states) => states.isLoading
);
