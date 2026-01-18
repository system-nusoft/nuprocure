import { AxiosResponse } from 'axios';
import { call, put, takeLatest } from 'redux-saga/effects';
import { persistor } from 'src/App';
import { AuthService } from 'src/services/auth';
import { LocalStorageService } from 'src/services/local-storage';
import {
  fetchLogoutDataFailure,
  fetchLogoutDataSuccess,
} from '../slices/features/auth';
import { requestTypes } from '../types';

const authService = new AuthService();
const localStorageService = new LocalStorageService();

function* fetchLogout(action: any) {
  const { payload } = action;

  try {
    const baseUrl: any = process.env.REACT_APP_BASE_URL;

    const response: AxiosResponse<any> = yield call(
      authService.signOut,
      baseUrl
    );

    yield call(localStorageService.remove, 'token');
    yield call(localStorageService.remove, 'user');
    yield call(persistor.pause);
    yield call(persistor.flush);
    yield call(persistor.purge);

    yield put(fetchLogoutDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchLogoutDataFailure({ statusCode, statusText }));
  }
}

export function* watchLogout() {
  yield takeLatest(requestTypes.LOGOUT_REQUEST, fetchLogout);
}
