import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  getSubCategoriesFailure,
  getSubCategoriesSuccess,
} from '../slices/features/getSubCategories';
import { requestTypes } from '../types';

const appService = new AppService();

function* getSubCategories(action: any) {
  const { payload } = action;
  const { id } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getSubCategories,
      baseUrl,
      id
    );

    payload?.cbSuccess && payload?.cbSuccess({ ...response });

    yield put(getSubCategoriesSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(getSubCategoriesFailure({ statusCode, statusText }));
  }
}

export function* watchGetSubCategories() {
  yield takeLatest(requestTypes.GET_SUB_CATEGORIES, getSubCategories);
}
