import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchAddProductFailure,
  fetchAddProductSuccess,
} from '../slices/features/addProduct';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchAddProduct(action: any) {
  const { payload } = action;
  const { data, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.addProduct,
      baseUrl,
      data,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(fetchAddProductSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchAddProductFailure({ statusCode, statusText }));
  }
}

export function* watchAddProduct() {
  yield takeLatest(requestTypes.POST_PRODUCT, fetchAddProduct);
}
