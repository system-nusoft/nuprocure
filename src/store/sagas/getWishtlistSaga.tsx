import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchWishlistFailure,
  fetchWishlistSuccess,
} from '../slices/features/wishlist';
import { requestTypes } from '../types';

const appService = new AppService();

function* getWishlistSaga(action: any) {
  const { payload } = action;
  const { userId, meta } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getWishlistRequest,
      baseUrl,
      userId,
      meta
    );

    payload?.cbSuccess && payload?.cbSuccess({ ...response });

    yield put(fetchWishlistSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchWishlistFailure({ statusCode, statusText }));
  }
}

export function* watchGetWishList() {
  yield takeLatest(requestTypes.WISHLIST_GET_REQUEST, getWishlistSaga);
}
