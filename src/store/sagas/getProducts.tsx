import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  getProductsFailure,
  getProductsSuccess,
} from '../slices/features/getProducts';
import { requestTypes } from '../types';

const appService = new AppService();

function* getProducts(action: any) {
  const { payload } = action;
  const { data, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getProducts,
      baseUrl,
      data,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(getProductsSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getProductsFailure({ statusCode, statusText }));
  }
}

export function* watchGetProducts() {
  yield takeLatest(requestTypes.GET_PRODUCTS, getProducts);
}
