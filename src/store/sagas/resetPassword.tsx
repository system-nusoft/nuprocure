import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchResetPasswordFailure,
  fetchResetPasswordSuccess,
} from '../slices/features/resetPassword';

import { requestTypes } from '../types';

const appService = new AppService();

function* resetPassword(action: any) {
  const { payload } = action;
  const { data, userId } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.resetPassword,
      baseUrl,
      userId,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchResetPasswordSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchResetPasswordFailure({ statusCode, statusText }));
  }
}

export function* watchResetPassword() {
  yield takeLatest(requestTypes.POST_RESET_PASSWORD, resetPassword);
}
