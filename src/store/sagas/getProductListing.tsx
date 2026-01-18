import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchProductListingFailure,
  fetchProductListingSuccess,
} from '../slices/features/getProducts';
import { requestTypes } from '../types';

const appService = new AppService();

function* getProductsListing(action: any) {
  const { payload } = action;
  const { id, search } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getProductListing,
      baseUrl,
      id,
      search
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchProductListingSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchProductListingFailure({ statusCode, statusText }));
  }
}

export function* watchGetProductsListing() {
  yield takeLatest(requestTypes.SEARCH_PRODUCT_LISTING, getProductsListing);
}
