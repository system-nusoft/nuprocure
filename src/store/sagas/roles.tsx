import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import { fetchRolesFailure, fetchRolesSuccess } from '../slices/features/roles';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchRoles(action: any) {
  const { payload } = action;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchRoles,
      baseUrl
    );

    yield put(fetchRolesSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchRolesFailure({ statusCode, statusText }));
  }
}

export function* watchRoles() {
  yield takeLatest(requestTypes.GET_ROLES_REQUEST, fetchRoles);
}
