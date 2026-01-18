import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  getOrganizationFailure,
  getOrganizationSuccess,
} from '../slices/features/getOrganization';
import { requestTypes } from '../types';

const appService = new AppService();

function* getOrganization(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getOrganization,
      baseUrl,
      id
    );

    yield put(getOrganizationSuccess({ ...response }));
    payload?.cbSuccess && payload.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getOrganizationFailure({ statusCode, statusText }));
  }
}

export function* watchGetOrganization() {
  yield takeLatest(requestTypes.GET_ORGANIZATION_REQUEST, getOrganization);
}
