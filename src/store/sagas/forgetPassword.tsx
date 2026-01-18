import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchForgetPasswordFailure,
  fetchForgetPasswordSuccess,
} from '../slices/features/forgetPassword';
import { requestTypes } from '../types';

const appService = new AppService();

function* forgetPassword(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.forgetPassword,
      baseUrl,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchForgetPasswordSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchForgetPasswordFailure({ statusCode, statusText }));
  }
}

export function* watchForgetPassword() {
  yield takeLatest(requestTypes.POST_FORGET_PASSWORD, forgetPassword);
}
