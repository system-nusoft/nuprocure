import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchBuyerDataFailure,
  fetchBuyerDataSuccess,
} from '../slices/features/buyers';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchBuyerList(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getBuyerList,
      baseUrl,
      data
    );

    yield put(fetchBuyerDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchBuyerDataFailure({ statusCode, statusText }));
  }
}

export function* watchBuyerList() {
  yield takeLatest(requestTypes.BUYER_REQUEST, fetchBuyerList);
}
