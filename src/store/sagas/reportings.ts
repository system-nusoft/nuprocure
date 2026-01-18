import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchReportingsFailure,
  fetchReportingsSuccess,
} from '../slices/features/reportingsReducer';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchReportingsSaga(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.reportings,
      baseUrl,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchReportingsSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchReportingsFailure({ statusCode, statusText }));
  }
}

export function* watchReportings() {
  yield takeLatest(requestTypes.FETCH_REPORTINGS_REQUEST, fetchReportingsSaga);
}
