import { createSelector } from 'reselect';

const forgetPasswordSelector = (state: TReduxState) =>
  state.features.forgetPassword;

export const getBaseUrl = createSelector(
  forgetPasswordSelector,
  (app) => app.baseUrl
);

export const getForgetPasswordData = createSelector(
  forgetPasswordSelector,
  (app) => app.apiStatus.data
);

export const getForgetPasswordState = createSelector(
  forgetPasswordSelector,
  (app) => app.forgetPassword
);

export const getForgetPasswordLoading = createSelector(
  getForgetPasswordState,
  (states) => states.isLoading
);
