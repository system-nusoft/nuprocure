import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import { getUserFailure, getUserSuccess } from '../slices/features/getUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchGetUser(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchGetUser,
      baseUrl,
      id
    );

    yield put(getUserSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getUserFailure({ statusCode, statusText }));
  }
}

export function* watchGetUser() {
  yield takeLatest(requestTypes.GET_USER_REQUEST, fetchGetUser);
}
