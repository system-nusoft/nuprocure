import { STATUS } from "./status-types";

export class FilterDataService {
  filter = (
    dispatch: any,
    request: any,
    state?: STATUS.ACTIVE | STATUS.INACTIVE | STATUS.PENDING | STATUS.ALL,
    api?: any
  ) => {
    if (state === STATUS.ACTIVE) {
      return dispatch(
        request({
          status: STATUS.ACTIVE,
          cbFailure: (message: string) => {
            api.error({
              message: message,
              duration: 2,
              className: "bg-lightRed rounded-1",
            });
          },
        })
      );
    }

    if (state === STATUS.INACTIVE) {
      return dispatch(
        request({
          status: STATUS.INACTIVE,
          cbFailure: (message: string) => {
            api.error({
              message: message,
              duration: 2,
              className: "bg-lightRed rounded-1",
            });
          },
        })
      );
    }

    if (state === STATUS.PENDING) {
      return dispatch(
        request({
          status: STATUS.PENDING,
          cbFailure: (message: string) => {
            api.error({
              message: message,
              duration: 2,
              className: "bg-lightRed rounded-1",
            });
          },
        })
      );
    }

    return dispatch(
      request({
        status: STATUS.ALL,
        cbFailure: (message: string) => {
          api.error({
            message: message,
            duration: 2,
            className: "bg-lightRed rounded-1",
          });
        },
      })
    );
  };
}
