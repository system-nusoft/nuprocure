import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  fetchUpdateAccountDataFailure,
  fetchUpdateAccountDataSuccess,
} from '../slices/features/updateAccount';
import { requestTypes } from '../types';

const appService = new AppService();

function* updateAccount(action: any) {
  const { payload } = action;
  const { data, id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.updateUserAccount,
      baseUrl,
      id,
      data
    );

    yield put(fetchUpdateAccountDataSuccess({ ...response }));
    payload.cbSuccess && payload.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchUpdateAccountDataFailure({ statusCode, statusText }));
  }
}

export function* watchUpdateAccount() {
  yield takeLatest(requestTypes.PUT_UPDATE_ACCOUNT_REQUEST, updateAccount);
}
