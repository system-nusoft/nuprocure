import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  getLocationFailure,
  getLocationSuccess,
} from '../slices/features/getLocation';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchLocation(action: any) {
  const { payload } = action;
  const { userId } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getLocationRequest,
      baseUrl,
      userId
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(getLocationSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getLocationFailure({ statusCode, statusText }));
  }
}

export function* watchGetLocation() {
  yield takeLatest(requestTypes.GET_LOCATION_REQUEST, fetchLocation);
}
