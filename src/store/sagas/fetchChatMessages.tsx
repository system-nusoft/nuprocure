import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  fetchChatFailure,
  fetchChatSuccess,
} from '../slices/features/chatMessages';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchChatSaga(action: any) {
  const { payload } = action;
  const { conversationId, userId, query } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchChatMessages,
      baseUrl,
      userId,
      conversationId,
      query
    );

    yield put(fetchChatSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchChatFailure({ statusCode, statusText }));
  }
}

export function* watchfetchChatSaga() {
  yield takeLatest(requestTypes.FETCH_CHAT_REQUEST, fetchChatSaga);
}
