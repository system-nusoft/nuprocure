import { AxiosResponse } from 'axios';
import { call, put, takeLatest } from 'redux-saga/effects';
import { AuthService } from 'src/services/auth';
import { LocalStorageService } from 'src/services/local-storage';
import {
  fetchLoginDataFailure,
  fetchLoginDataSuccess,
} from '../slices/features/auth';
import { requestTypes } from '../types';

const authService = new AuthService();
const localStorageService = new LocalStorageService();

function* fetchLogin(action: any) {
  const { payload } = action;
  const { email, password } = payload;

  try {
    const baseUrl: any = process.env.REACT_APP_BASE_URL;

    const data = {
      email: email,
      password: password,
    };

    const response: AxiosResponse<any> = yield call(
      authService.signIn,
      baseUrl,
      data
    );

    yield call(
      localStorageService.persist,
      'token',
      response?.data?.accessToken
    );
    yield call(localStorageService.persist, 'user', response?.data);

    yield put(fetchLoginDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchLoginDataFailure({ statusCode, statusText }));
  }
}

export function* watchLogin() {
  yield takeLatest(requestTypes.LOGIN_REQUEST, fetchLogin);
}
