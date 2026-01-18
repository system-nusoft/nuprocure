import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchAddUserFailure,
  fetchAddUserSuccess,
} from '../slices/features/addUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchAddUser(action: any) {
  const { payload } = action;
  const { param, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.addUser,
      baseUrl,
      id,
      param
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchAddUserSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchAddUserFailure({ statusCode, statusText }));
  }
}

export function* watchAddUser() {
  yield takeLatest(requestTypes.POST_ADD_USER, fetchAddUser);
}
