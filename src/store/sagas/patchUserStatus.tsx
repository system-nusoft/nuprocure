import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  patchUserStatusFailure,
  patchUserStatusSuccess,
} from '../slices/features/patchUserStatus';
import { requestTypes } from '../types';

const appService = new AppService();

function* patchUserStatus(action: any) {
  const { payload } = action;
  const { id, status } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const data = {
      status: status,
    };

    const response: AxiosResponse<any> = yield call(
      appService.patchUserStatus,
      baseUrl,
      id,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(patchUserStatusSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(patchUserStatusFailure({ statusCode, statusText }));
  }
}

export function* watchPatchUserStatus() {
  yield takeLatest(requestTypes.PATCH_STATUS_REQUEST, patchUserStatus);
}
