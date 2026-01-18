import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  postWishlistFailure,
  postWishlistSuccess,
} from '../slices/features/wishlist';
import { requestTypes } from '../types';

const appService = new AppService();

function* postWishlistSaga(action: any) {
  const { payload } = action;
  const { userId, subCategory, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postWishlistRequest,
      baseUrl,
      userId,
      subCategory
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(postWishlistSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postWishlistFailure({ statusCode, statusText }));
  }
}

export function* watchPostWishList() {
  yield takeLatest(requestTypes.WISHLIST_POST_REQUEST, postWishlistSaga);
}
