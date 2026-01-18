import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  viewProposalFailure,
  viewProposalSuccess,
} from '../slices/features/viewProposal';
import { requestTypes } from '../types';

const appService = new AppService();

function* viewProposal(action: any) {
  const { payload } = action;
  const { id, userId } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const response: AxiosResponse<any> = yield call(
      appService.viewProposal,
      baseUrl,
      id,
      userId
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(viewProposalSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(viewProposalFailure({ statusCode, statusText }));
  }
}

export function* watchViewProposal() {
  yield takeLatest(requestTypes.VIEW_PROPOSAL, viewProposal);
}
