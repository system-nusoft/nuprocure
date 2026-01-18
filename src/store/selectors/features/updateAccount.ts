import { createSelector } from 'reselect';

const UpdateAccountSelector = (state: TReduxState) => state.features.updateAccount;

export const getBaseUrl = createSelector(
  UpdateAccountSelector,
  (app) => app.baseUrl,
);

export const updateAccountData = createSelector(
  UpdateAccountSelector,
  (app) => app.apiStatus.data,
);

export const updateAccountState = createSelector(
  UpdateAccountSelector,
  (app) => app.updateAccountState,
);

export const getUpdateAccountLoading = createSelector(
  updateAccountState,
  (states) => states.isLoading,
);
