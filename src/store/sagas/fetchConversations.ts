import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  fetchConversationsFailure,
  fetchConversationsSuccess,
} from '../slices/features/conversation';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchConversations(action: any) {
  const { payload } = action;
  const { id, query } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.fetchConversations,
      baseUrl,
      id,
      query
    );

    yield put(fetchConversationsSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess({ ...response });
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchConversationsFailure({ statusCode, statusText }));
  }
}

export function* watchConversations() {
  yield takeLatest(
    requestTypes.FETCH_CONVERSATIONS_REQUEST,
    fetchConversations
  );
}
