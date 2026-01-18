import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  baseUrl: process.env.REACT_APP_BASE_URL,
  uploadPictureState: {
    isLoading: false,
    error: null,
  },
  apiStatus: {
    statusCode: null,
    statusText: null,
    data: false,
  },
};

export const uploadPictureSlice = createSlice({
  name: 'uploadPicture',
  initialState: INITIAL_STATE,
  reducers: {
    fetchUploadPictureData: (state) => {
      state.uploadPictureState.isLoading = true;
    },
    fetchUploadPictureSuccess: (state, action: PayloadAction<any>) => ({
      ...state,
      uploadPictureState: {
        ...state.uploadPictureState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
        data: action.payload?.data,
      },
    }),
    fetchUploadPictureFailure: (state, action: PayloadAction<any>) => ({
      ...state,
      uploadPictureState: {
        ...state.uploadPictureState,
        error: action.payload?.message,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: action.payload?.statusCode,
        statusText: action.payload?.statusText,
      },
    }),
    clearUploadPicture: (state) => ({
      ...state,
      uploadPictureState: {
        ...state.uploadPictureState,
        error: null,
        isLoading: false,
      },
      apiStatus: {
        ...state.apiStatus,
        statusCode: null,
        statusText: null,
        data: false,
      },
    }),
  },
});

export const {
  fetchUploadPictureData,
  fetchUploadPictureSuccess,
  fetchUploadPictureFailure,
  clearUploadPicture,
} = uploadPictureSlice.actions;
export const uploadPictureReducer = uploadPictureSlice.reducer;
