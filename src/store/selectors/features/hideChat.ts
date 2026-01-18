import { createSelector } from 'reselect';

const hideChatSelector = (state: TReduxState) => state.features.hideChat;

export const BaseUrl = createSelector(hideChatSelector, (app) => app.baseUrl);

export const hideChatStateData = createSelector(
  hideChatSelector,
  (app) => app.apiStatus.data
);

export const hideChatState = createSelector(
  hideChatSelector,
  (app) => app.hideChatState
);

export const hideChatStateLoading = createSelector(
  hideChatState,
  (states) => states.isLoading
);
