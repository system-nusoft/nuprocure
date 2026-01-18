import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  postRolesFailure,
  postRolesSuccess,
} from '../slices/features/postRoles';
import { fetchRoles } from '../slices/features/roles';
import { requestTypes } from '../types';

const appService = new AppService();

function* postRoles(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postRoles,
      baseUrl,
      data
    );

    yield put(postRolesSuccess({ ...response }));
    yield put(fetchRoles());

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postRolesFailure({ statusCode, statusText }));
  }
}

export function* watchPostRoles() {
  yield takeLatest(requestTypes.POST_ROLES_REQUEST, postRoles);
}
