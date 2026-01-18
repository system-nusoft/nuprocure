import { createSelector } from 'reselect';

const signupSelector = (state: TReduxState) => state.features.signup;


export const getBaseUrl = createSelector(signupSelector, (app) => app.baseUrl);

export const getSignuptData = createSelector(
    signupSelector,
  (app) => app.apiStatus.data,
);

export const getSignupState = createSelector(
    signupSelector,
  (app) => app.signupState,
);

export const getSiguptLoading = createSelector(
  getSignupState,
  (state) => state.isLoading,
);
