import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  fetchChangePasswordFailure,
  fetchChangePasswordSuccess,
} from '../slices/features/changePassword';
import { requestTypes } from '../types';

const appService = new AppService();

function* postPassword(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchChangePassword,
      baseUrl,
      data
    );

    yield put(fetchChangePasswordSuccess({ ...response }));
    payload?.cbSuccess && payload.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchChangePasswordFailure({ statusCode, statusText }));
  }
}

export function* watchPostPassword() {
  yield takeLatest(requestTypes.POST_CHANGE_PASSWORD, postPassword);
}