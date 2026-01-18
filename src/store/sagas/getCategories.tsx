import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  getCategoriesFailure,
  getCategoriesSuccess,
} from '../slices/features/getCategories';
import { requestTypes } from '../types';

const appService = new AppService();

function* getCategories(action: any) {
  const { payload } = action;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getCategories,
      baseUrl,
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(getCategoriesSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getCategoriesFailure({ statusCode, statusText }));
  }
}

export function* watchGetCategories() {
  yield takeLatest(requestTypes.GET_CATEGORIES, getCategories);
}
