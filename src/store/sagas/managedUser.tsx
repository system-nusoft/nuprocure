import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchManagedUserFailure,
  fetchManagedUserSuccess,
} from '../slices/features/managedUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchManagedUser(action: any) {
  const { payload } = action;
  const { page, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getManagedUser,
      baseUrl,
      id,
      page
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchManagedUserSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchManagedUserFailure({ statusCode, statusText }));
  }
}

export function* watchManagedUser() {
  yield takeLatest(requestTypes.GET_MANAGED_USER, fetchManagedUser);
}
