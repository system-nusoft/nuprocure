import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchUploadPictureFailure,
  fetchUploadPictureSuccess,
} from '../slices/features/uploadPicture';
import { requestTypes } from '../types';

const appService = new AppService();

function* uploadPicture(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.uploadPicture,
      baseUrl,
      data
    );

    yield put(fetchUploadPictureSuccess({ ...response }));
    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    if (Array.isArray(errors?.data?.errors)) {
      const { statusCode, statusText, message } = errors?.data?.errors[0];

      payload?.cbFailure && payload?.cbFailure(message);

      yield put(fetchUploadPictureFailure({ statusCode, statusText }));
    } else {
      yield put(
        fetchUploadPictureFailure({ statusCode: 400, statusText: 'Error' })
      );
    }
  }
}

export function* watchUploadPicture() {
  yield takeLatest(requestTypes.POST_UPLOAD_PICTURE_REQUEST, uploadPicture);
}
