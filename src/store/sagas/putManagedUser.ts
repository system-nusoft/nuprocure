import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  putAddUserFailure,
  putAddUserSuccess,
} from '../slices/features/addUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* putManagedUser(action: any) {
  const { payload } = action;
  const { data, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.putManagedUser,
      baseUrl,
      id,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(putAddUserSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(putAddUserFailure({ statusCode, statusText }));
  }
}

export function* watchPutManagedUser() {
  yield takeLatest(requestTypes.PUT_MANAGED_USER, putManagedUser);
}
