import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  putAddProductFailure,
  putAddProductSuccess,
} from '../slices/features/addProduct';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchPutProduct(action: any) {
  const { payload } = action;
  const { data, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.putProduct,
      baseUrl,
      data,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(putAddProductSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(putAddProductFailure({ statusCode, statusText }));
  }
}

export function* watchPutProduct() {
  yield takeLatest(requestTypes.PUT_PRODUCT, fetchPutProduct);
}
