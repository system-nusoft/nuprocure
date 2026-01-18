import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  deleteWishlistFailure,
  deleteWishlistSuccess,
} from '../slices/features/wishlist';
import { requestTypes } from '../types';

const appService = new AppService();

function* deleteWishlistSaga(action: any) {
  const { payload } = action;
  const { userId, subCategory } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.deleteWishlistRequest,
      baseUrl,
      userId,
      subCategory
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(deleteWishlistSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(deleteWishlistFailure({ statusCode, statusText }));
  }
}

export function* watchDeleteWishList() {
  yield takeLatest(requestTypes.WISHLIST_DELETE_REQUEST, deleteWishlistSaga);
}
