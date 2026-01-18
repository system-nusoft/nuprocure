import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchUserFeaturesFailure,
  fetchUserFeaturesSuccess,
} from '../slices/features/userPermission';
import { requestTypes } from '../types';

const appService = new AppService();

function* userPermission(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getUserPermission,
      baseUrl,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchUserFeaturesSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchUserFeaturesFailure({ statusCode, statusText }));
  }
}

export function* watchUserPermission() {
  yield takeLatest(requestTypes.GET_USER_FEATURES, userPermission);
}
