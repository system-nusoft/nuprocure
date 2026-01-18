import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  fetchManagedUserRoleFailure,
  fetchManagedUserRoleSuccess,
} from '../slices/features/managedUserRole';
import { requestTypes } from '../types';

const appService = new AppService();

function* getManagedUserRoles(action: any) {
  const { payload } = action;
  const { id, meta } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getManagedUserRole,
      baseUrl,
      id,
      meta
    );

    yield put(fetchManagedUserRoleSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchManagedUserRoleFailure({ statusCode, statusText }));
  }
}

export function* watchManagedUserRoles() {
  yield takeLatest(requestTypes.GET_MANAGED_USER_ROLES, getManagedUserRoles);
}
