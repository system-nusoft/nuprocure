import { takeEvery, put } from 'redux-saga/effects';
import { toggleLoading, toggleLoadingFailure } from '../slices/features/app';

function* fetchApp() {
  try {
    yield put(toggleLoading());
  } catch (error: any) {
    yield put(toggleLoadingFailure());
  }
}

export const appSagas = [takeEvery('app/toggleLoading', fetchApp)];
