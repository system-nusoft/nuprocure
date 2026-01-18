import { createSelector } from 'reselect';

const conversationsSelector = (state: TReduxState) =>
  state.features.conversations;

export const getBaseUrl = createSelector(
  conversationsSelector,
  (app) => app.baseUrl
);

export const conversationsData = createSelector(
  conversationsSelector,
  (app) => app.apiStatus.data
);

export const getConversationId = createSelector(
  conversationsSelector,
  (app) => app.conversationId
);
export const getSocketResponse = createSelector(
  conversationsSelector,
  (app) => app.res
);

export const postConversationsData = createSelector(
  conversationsSelector,
  (app) => app.postApiStatus.data
);
export const conversationsState = createSelector(
  conversationsSelector,
  (app) => app.conversationState
);

export const conversationsLoading = createSelector(
  conversationsState,
  (states) => states.isLoading
);
