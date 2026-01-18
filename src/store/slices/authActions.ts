import { requestTypes } from '../types';

class RequestAuthAction {
  static Login(payload: any) {
    return {
      type: requestTypes.LOGIN_REQUEST,
      payload,
    };
  }
  static Logout(payload?: any) {
    return {
      type: requestTypes.LOGOUT_REQUEST,
      payload,
    };
  }
  static signup(payload?: any) {
    return {
      type: requestTypes.SIGNUP_REQUEST,
      payload,
    };
  }
}

export default RequestAuthAction;
