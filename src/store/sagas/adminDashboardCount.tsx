import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/adminDashboardCount';
import {
  fetchAdminDashboardFailure,
  fetchAdminDashboardSuccess,
} from '../slices/features/adminDashboardCount';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchAdminDashboardcount(action: any) {
  const { payload } = action;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getDashboardCount,
      baseUrl
    );

    yield put(fetchAdminDashboardSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchAdminDashboardFailure({ statusCode, statusText }));
  }
}

export function* watchAdminDashboardCount() {
  yield takeLatest(
    requestTypes.ADMIN_DASHBOARD_COUNT,
    fetchAdminDashboardcount
  );
}
