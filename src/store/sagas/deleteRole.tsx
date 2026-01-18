import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  postDeleteRolesFailure,
  postDeleteRolesSuccess,
} from '../slices/features/postRoles';
import { requestTypes } from '../types';

const appService = new AppService();

function* postDeleteRoles(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.deleteRole,
      baseUrl,
      id
    );

    yield put(postDeleteRolesSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postDeleteRolesFailure({ statusCode, statusText }));
  }
}

export function* watchPostDeleteRoles() {
  yield takeLatest(requestTypes.DELETE_ROLE_REQUEST, postDeleteRoles);
}
