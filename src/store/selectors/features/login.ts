import { createSelector } from 'reselect';

/**
 *
 * @param state
 */

const LoginSelector = (state: TReduxState) => state.features.login;

export const getLoginData = createSelector(
  LoginSelector,
  (app) => app.apiStatus.data
);

export const getIsVerified = createSelector(
  LoginSelector,
  (app) => app.apiStatus.data?.getIsVerified
);
export const getLoginStatus = createSelector(
  LoginSelector,
  (app) => app.apiStatus.data?.status
);

export const getLoginState = createSelector(
  LoginSelector,
  (app) => app.loginState
);

export const getLoginLoading = createSelector(
  getLoginState,
  (rolesStates) => rolesStates.isLoading
);
