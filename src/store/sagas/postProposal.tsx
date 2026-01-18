import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  postProposalDataFailure,
  postProposalDataSuccess,
} from '../slices/features/proposal';
import { requestTypes } from '../types';

const appService = new AppService();

function* postProposalSaga(action: any) {
  const { payload } = action;
  const { id, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.postProposal,
      baseUrl,
      id,
      data
    );

    yield put(postProposalDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(postProposalDataFailure({ statusCode, statusText }));
  }
}

export function* watchPostProposal() {
  yield takeLatest(requestTypes.POST_PROPOSAL_REQUEST, postProposalSaga);
}
