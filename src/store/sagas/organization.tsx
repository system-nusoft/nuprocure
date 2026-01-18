import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/getUser';
import {
  postOrganizationFailure,
  postOrganizationSuccess,
} from '../slices/features/organization';
import { requestTypes } from '../types';

const appService = new AppService();

function* postOrganization(action: any) {
  const { payload } = action;
  const { id, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postOrganization,
      baseUrl,
      id,
      data
    );

    yield put(postOrganizationSuccess({ ...response }));
    payload?.cbSuccess && payload.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postOrganizationFailure({ statusCode, statusText }));
  }
}

export function* watchPostOrganization() {
  yield takeLatest(requestTypes.POST_ORGANIZATION_REQUEST, postOrganization);
}
