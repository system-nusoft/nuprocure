import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AuthService } from 'src/services/auth';
import { getBaseUrl } from '../selectors/features/signup';
import {
  fetchSignupFailure,
  fetchSignupSuccess,
} from '../slices/features/signup';
import { requestTypes } from '../types';

const authService = new AuthService();

function* fetchSignup(action: any) {
  const { payload } = action;
  const { name, email, password, referenceId, type } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const data = {
      name: name,
      email: email,
      password: password,
      type: type,
      referenceId: referenceId,
    };

    const response: AxiosResponse<any> = yield call(
      authService.signUp,
      baseUrl,
      data
    );

    yield put(fetchSignupSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess(response.data);
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchSignupFailure({ statusCode, statusText }));
  }
}

export function* watchSignup() {
  yield takeLatest(requestTypes.SIGNUP_REQUEST, fetchSignup);
}
