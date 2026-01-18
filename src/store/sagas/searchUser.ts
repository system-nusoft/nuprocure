import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/forgetPassword';
import {
  searchUserFailure,
  searchUserSuccess,
} from '../slices/features/searchUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchSearchUser(action: any) {
  const { payload } = action;
  const { data, sdi } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchSearchUser,
      baseUrl,
      data,
      sdi
    );
    yield put(searchUserSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(searchUserFailure({ statusCode, statusText }));
  }
}

export function* watchSearchUser() {
  yield takeLatest(requestTypes.SEARCH_USERS, fetchSearchUser);
}
