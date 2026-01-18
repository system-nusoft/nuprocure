import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  getAvailablePermissionsFailure,
  getAvailablePermissionsSuccess,
} from '../slices/features/availablePermissions';
import { requestTypes } from '../types';

const appService = new AppService();

function* getAvailablePermissions(action: any) {
  const { payload } = action;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.availablePermissions,
      baseUrl
    );

    yield put(getAvailablePermissionsSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getAvailablePermissionsFailure({ statusCode, statusText }));
  }
}

export function* watchAvailablePermissions() {
  yield takeLatest(
    requestTypes.GET_AVAILABLE_PERMISSIONS,
    getAvailablePermissions
  );
}
