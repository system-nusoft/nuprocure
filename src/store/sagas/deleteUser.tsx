import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/deleteUser';
import {
  deleteUserFailure,
  deleteUserSuccess,
} from '../slices/features/deleteUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* putDeleteUser(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.putDeleteUser,
      baseUrl,
      id
    );

    yield put(deleteUserSuccess({ ...response }));

    payload.cbSuccess && payload.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(deleteUserFailure({ statusCode, statusText }));
  }
}

export function* watchDeleteUser() {
  yield takeLatest(requestTypes.DELETE_ROW_REQUEST, putDeleteUser);
}
