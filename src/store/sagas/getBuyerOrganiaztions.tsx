import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  getBuyerOrganizationsFailure,
  getBuyerOrganizationsSuccess,
} from '../slices/features/getBuyerOrganizations';
import { requestTypes } from '../types';

const appService = new AppService();

function* getBuyerOrganizations(action: any) {
  const { payload } = action;
  const { data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getBuyerOrganizations,
      baseUrl,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(getBuyerOrganizationsSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getBuyerOrganizationsFailure({ statusCode, statusText }));
  }
}

export function* watchGetBuyerOrganizations() {
  yield takeLatest(requestTypes.GET_BUYER_ORGANIZATIONS, getBuyerOrganizations);
}
