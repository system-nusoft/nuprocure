import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  fetchfeaturesFailure,
  fetchfeaturesSuccess,
} from '../slices/features/features';
import { requestTypes } from '../types';

const appService = new AppService();

function* getFeatures(action: any) {
  const { payload } = action;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getFeatures,
      baseUrl
    );

    yield put(fetchfeaturesSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchfeaturesFailure({ statusCode, statusText }));
  }
}

export function* watchGetFeatures() {
  yield takeLatest(requestTypes.GET_FEATURES, getFeatures);
}
