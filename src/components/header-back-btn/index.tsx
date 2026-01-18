import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { LeftArrow } from 'src/assets/svg';
import { STATUS } from 'src/constants/status-types';
import RequestAppAction from 'src/store/slices/appActions';
import Button from '../button';
import { DisplayNotification } from '../notification/notification';
import styles from './header-back-btn.module.scss';

const { Text } = Typography;

interface HeaderProps {
  title: string;
  status: string;
  id: string;
}

const HeaderBackBtn = ({ title, status, id }: HeaderProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { t } = useTranslation();

  const authorizeStatus = () => {
    dispatch(
      RequestAppAction.patchUserStatus({
        id: id,
        status: STATUS.ACTIVE,
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('status.success'),
          });

          setTimeout(() => {
            navigate(-1);
          }, 1000);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const rejectStatus = () => {
    dispatch(
      RequestAppAction.patchUserStatus({
        id: id,
        status: STATUS.INACTIVE,
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('status.success'),
          });
          setTimeout(() => {
            navigate(-1);
          }, 1000);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const deleteUser = () => {
    dispatch(
      RequestAppAction.putDeleteRow({
        id: id,
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const returnButtonType = (btnType: string) => {
    if (btnType === STATUS.PENDING || btnType === STATUS.PENDING_APPROVAL) {
      return (
        <div className="flex-row d-flex justify-content-end">
          <Button
            onBtnClick={rejectStatus}
            title="Reject"
            btnClass="error_filled_btn"
          />
          <div className="ms-3">
            <Button
              onBtnClick={authorizeStatus}
              title="Approve"
              btnClass="full_btn"
            />
          </div>
        </div>
      );
    } else if (btnType === STATUS.INACTIVE) {
      return (
        <div className="flex-row d-flex justify-content-end">
          <div className="ms-3">
            <Button
              onBtnClick={deleteUser}
              title="Delete"
              btnClass="error_filled_btn"
            />
          </div>
        </div>
      );
    }

    return <></>;
  };

  return (
    <div className="bg-light rounded-1 d-flex justify-content-start align-items-center">
      <div className="row  p-2 w-100  d-flex justify-content-around align-items-center">
        <div className="col-9 ">
          <div className="flex-row d-flex">
            <div
              onClick={() => navigate(-1)}
              className="cursor_pointer align-items-center"
            >
              <div className="p-1 rounded-1 align-items-center d-flex bg-background">
                <LeftArrow />
              </div>
            </div>
            <div className="d-flex ms-4">
              <Text className={styles.heading}>{title}</Text>
            </div>
          </div>
        </div>

        <div className="col-3">{returnButtonType(status)}</div>
      </div>
    </div>
  );
};

export default HeaderBackBtn;
