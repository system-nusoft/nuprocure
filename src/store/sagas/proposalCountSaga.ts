import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  fetchProposalCountFailure,
  fetchProposalCountSuccess,
} from '../slices/features/proposlaCount';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchProposalCountSaga(action: any) {
  const { payload } = action;
  const { id, meta } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.getProposalListing,
      baseUrl,
      id,
      meta
    );

    yield put(fetchProposalCountSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchProposalCountFailure({ statusCode, statusText }));
  }
}

export function* watchProposalCount() {
  yield takeLatest(requestTypes.PROPOSAL_COUNT_REQUEST, fetchProposalCountSaga);
}
