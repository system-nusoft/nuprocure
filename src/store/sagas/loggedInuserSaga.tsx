import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchLoggedUserFailure,
  fetchLoggedUserSuccess,
} from '../slices/features/loggedUser';

import { requestTypes } from '../types';

const appService = new AppService();

function* loggedInUserSaga(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchGetUser,
      baseUrl,
      id
    );

    yield put(fetchLoggedUserSuccess({ ...response }));
    payload.cbSuccess && payload.cbSuccess(response);
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchLoggedUserFailure({ statusCode, statusText }));
  }
}

export function* watchLoggedInUser() {
  yield takeLatest(requestTypes.LOGGED_USER_REQUEST, loggedInUserSaga);
}
