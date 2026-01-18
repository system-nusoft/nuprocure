import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchDeleteManagedUserFailure,
  fetchDeleteManagedUserSuccess,
} from '../slices/features/addUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchDeleteManagedUser(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.deleteManagedUser,
      baseUrl,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchDeleteManagedUserSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchDeleteManagedUserFailure({ statusCode, statusText }));
  }
}

export function* watchDeleteManagedUser() {
  yield takeLatest(requestTypes.DELETE_USER_REQUEST, fetchDeleteManagedUser);
}
