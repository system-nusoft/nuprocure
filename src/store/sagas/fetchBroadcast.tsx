import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  fetchBroadcastFailure,
  fetchBroadcastSuccess,
} from '../slices/features/broadcastMsg';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchBroadcastSaga(action: any) {
  const { payload } = action;
  const { id, content, participants } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const data = {
      content: content,
      participants: participants,
    };

    const response: AxiosResponse<any> = yield call(
      appService.fetchBroadcast,
      baseUrl,
      id,
      data
    );

    yield put(fetchBroadcastSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchBroadcastFailure({ statusCode, statusText }));
  }
}

export function* watchBroadcastMsg() {
  yield takeLatest(requestTypes.BROADCAST_REQUEST, fetchBroadcastSaga);
}
