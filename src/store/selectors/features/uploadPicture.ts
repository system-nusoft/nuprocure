import { createSelector } from 'reselect';

const UploadPictureSelector = (state: TReduxState) =>
  state.features.uploadPicture;

export const getBaseUrl = createSelector(
  UploadPictureSelector,
  (app) => app.baseUrl
);

export const uploadPictureData = createSelector(
  UploadPictureSelector,
  (app) => app.apiStatus.data
);

export const uploadPictureState = createSelector(
  UploadPictureSelector,
  (app) => app.uploadPictureState
);

export const getUploadPictureLoading = createSelector(
  uploadPictureState,
  (states) => states.isLoading
);
