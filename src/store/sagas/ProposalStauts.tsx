import { AxiosResponse } from 'axios';
import { call, put, select, takeLatest } from 'redux-saga/effects';
import { AppService } from 'src/services/app';
import { getBaseUrl } from '../selectors/features/userStatus';
import {
  patchStatusFailure,
  patchStatusSuccess,
} from '../slices/features/proposal';
import { requestTypes } from '../types';

const appService = new AppService();

function* patchProposalStatus(action: any) {
  const { payload } = action;
  const { id, status, orgId } = payload;

  try {
    const baseUrl: string = yield select(getBaseUrl);

    const data = {
      status: status,
      organizationId: orgId,
    };

    const response: AxiosResponse<any> = yield call(
      appService.patchProposalStatus,
      baseUrl,
      id,
      data
    );

    payload?.cbSuccess && payload?.cbSuccess();

    yield put(patchStatusSuccess({ ...response }));
  } catch (errors: any) {
    const { statusCode, statusText, message } = errors?.data?.errors[0];

    payload?.cbFailure && payload?.cbFailure(message);

    yield put(patchStatusFailure({ statusCode, statusText }));
  }
}

export function* watchPatchProposalStatus() {
  yield takeLatest(requestTypes.PROPOSAL_STATUS_REQUEST, patchProposalStatus);
}
