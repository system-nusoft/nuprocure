import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/supplierList';
import {
  fetchSupplierDataFailure,
  fetchSupplierDataSuccess,
} from '../slices/features/supplier';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchSupplierList(action: any) {
  const { payload } = action;
  const { data, sdi, service } = payload;
  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getSupplierList,
      baseUrl,
      data,
      sdi,
      service
    );

    yield put(fetchSupplierDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchSupplierDataFailure({ statusCode, statusText }));
  }
}

export function* watchSupplierList() {
  yield takeLatest(requestTypes.SUPPLIER_REQUEST, fetchSupplierList);
}
