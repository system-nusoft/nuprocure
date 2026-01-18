import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  postUserFeaturesFailure,
  postUserFeaturesSuccess,
} from '../slices/features/userFeatures';
import { requestTypes } from '../types';

const appService = new AppService();

function* postUserFeatures(action: any) {
  const { payload } = action;
  const { id, data } = payload;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postFeatures,
      baseUrl,
      id,
      data
    );

    yield put(postUserFeaturesSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postUserFeaturesFailure({ statusCode, statusText }));
  }
}

export function* watchPostUserFeatures() {
  yield takeLatest(requestTypes.POST_USER_FEATURES, postUserFeatures);
}
