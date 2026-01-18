import { createSelector } from 'reselect';

const chatSelector = (state: TReduxState) => state.features.chat;

export const getBaseUrl = createSelector(chatSelector, (app) => app.baseUrl);

export const chatMessagesData = createSelector(
  chatSelector,
  (app) => app.apiStatus.data
);

export const chatState = createSelector(chatSelector, (app) => app.chatState);

export const chatMessagesLoading = createSelector(
  chatState,
  (states) => states.isLoading
);
