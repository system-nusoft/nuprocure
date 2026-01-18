import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/signup';
import {
  putProposalDataFailure,
  putProposalDataSuccess,
} from '../slices/features/proposal';
import { requestTypes } from '../types';

const appService = new AppService();

function* putProposalSaga(action: any) {
  const { payload } = action;
  const { id, data } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.putProposal,
      baseUrl,
      id,
      data
    );

    yield put(putProposalDataSuccess({ ...response }));

    payload?.cbSuccess && payload?.cbSuccess();
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];
    payload?.cbFailure && payload?.cbFailure(message);

    yield put(putProposalDataFailure({ statusCode, statusText }));
  }
}

export function* watchPutProposal() {
  yield takeLatest(requestTypes.PUT_PROPOSAL_REQUEST, putProposalSaga);
}
