import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  postConversationsFailure,
  postConversationsSuccess,
} from '../slices/features/conversation';
import { requestTypes } from '../types';

const appService = new AppService();

function* postConversations(action: any) {
  const { payload } = action;
  const { userId, ids } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const id = {
      participants: ids,
    };

    const response: AxiosResponse<any> = yield call(
      appService.postConversations,
      baseUrl,
      id,
      userId
    );

    yield put(postConversationsSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postConversationsFailure({ statusCode, statusText }));
  }
}

export function* watchPostConversations() {
  yield takeLatest(requestTypes.POST_CONVERSATIONS_REQUEST, postConversations);
}
