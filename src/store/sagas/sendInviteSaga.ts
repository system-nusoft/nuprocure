import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchSendInviteFailure,
  fetchSendInviteSuccess,
} from '../slices/features/searchUser';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchSendInviteSaga(action: any) {
  const { payload } = action;
  const { id, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.sendInviteRequest,
      baseUrl,
      id,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchSendInviteSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchSendInviteFailure({ statusCode, statusText }));
  }
}

export function* watchSendInvite() {
  yield takeLatest(requestTypes.SEND_INVITE_REQUEST, fetchSendInviteSaga);
}
