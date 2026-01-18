import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  deleteProductFailure,
  deleteProductSuccess,
} from '../slices/features/addProduct';
import { requestTypes } from '../types';

const appService = new AppService();

function* deleteProduct(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.deleteProduct,
      baseUrl,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(deleteProductSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(deleteProductFailure({ statusCode, statusText }));
  }
}

export function* watchDeleteProduct() {
  yield takeLatest(requestTypes.DELETE_PRODUCT, deleteProduct);
}
