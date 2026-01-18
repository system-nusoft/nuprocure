import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  postUserRoleFailure,
  postUserRoleSuccess,
} from '../slices/features/userRole';
import { requestTypes } from '../types';

const appService = new AppService();

function* postUserRoles(action: any) {
  const { payload } = action;
  const { id, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postUserRole,
      baseUrl,
      id,
      data
    );

    yield put(postUserRoleSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postUserRoleFailure({ statusCode, statusText }));
  }
}

export function* watchUserRoles() {
  yield takeLatest(requestTypes.POST_USER_ROLE, postUserRoles);
}
