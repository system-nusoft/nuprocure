import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  postMessageFailure,
  postMessageSuccess,
} from '../slices/features/chatMessages';
import { requestTypes } from '../types';

const appService = new AppService();

function* postMessageSaga(action: any) {
  const { payload } = action;
  const { conversationId, userId, content } = payload;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const data = {
      content: content,
    };

    const response: AxiosResponse<any> = yield call(
      appService.sendMessage,
      baseUrl,
      userId,
      conversationId,
      data
    );

    yield put(postMessageSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postMessageFailure({ statusCode, statusText }));
  }
}

export function* watchSendMessage() {
  yield takeLatest(requestTypes.SEND_CHAT_MESSAGE_REQUEST, postMessageSaga);
}
