import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  fetchProposalDataFailure,
  fetchProposalDataSuccess,
} from '../slices/features/proposal';
import { requestTypes } from '../types';

const appService = new AppService();

function* fetchProposalSaga(action: any) {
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

    yield put(fetchProposalDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(fetchProposalDataFailure({ statusCode, statusText }));
  }
}

export function* watchProposal() {
  yield takeLatest(requestTypes.PROPOSAL_LISTING_REQUEST, fetchProposalSaga);
}
