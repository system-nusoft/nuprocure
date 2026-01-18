import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  hideChatRequestFailure,
  hideChatRequestSuccess,
} from '../slices/features/hideChat';
import { requestTypes } from '../types';

const appService = new AppService();

function* hideChatReqestSaga(action: any) {
  const { payload } = action;
  const { id, data, conversationId } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.hideChatEndPoint,
      baseUrl,
      id,
      conversationId,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(hideChatRequestSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(hideChatRequestFailure({ statusCode, statusText }));
  }
}

export function* watchHideChatRequest() {
  yield takeLatest(requestTypes.HIDE_CHAT_REQUEST, hideChatReqestSaga);
}
