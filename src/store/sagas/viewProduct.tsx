import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  viewProductFailure,
  viewProductSuccess,
} from '../slices/features/viewProduct';
import { requestTypes } from '../types';

const appService = new AppService();

function* viewProduct(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.viewProduct,
      baseUrl,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess({ ...response });

    yield put(viewProductSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(viewProductFailure({ statusCode, statusText }));
  }
}

export function* watchviewProduct() {
  yield takeLatest(requestTypes.VIEW_PRODUCT, viewProduct);
}
