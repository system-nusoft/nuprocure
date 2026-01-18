import { Dropdown, MenuProps, Modal, Typography } from 'antd';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import { DownArrow, Enter } from 'src/assets/svg';
import { STATUS } from 'src/constants/status-types';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import RequestAuthAction from 'src/store/slices/authActions';
import Colors from 'src/themes/colors';
import { publicRoutes } from '../../../src/constants/auth';
import Styles from './header.module.scss';

const { Text } = Typography;

const NavBar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const initialData: any = useSelector(getLoggedUserData);
  const isLoggedIn = useSelector(getLoginData);

  useEffect(() => {
    if (userData) {
      dispatch(
        RequestAppAction.fetchLoggedUser({
          id: userData?.id,
        })
      );
    }
  }, []);

  const validateAuthScreens = () => {
    if (
      publicRoutes.find((route) => matchPath(route, location.pathname)) &&
      isLoggedIn?.status !== STATUS.ACTIVE
    ) {
      return false;
    }
    return true;
  };

  const handleLogout = () => {
    Modal.confirm({
      title: t('logout.logout'),
      content: t('logout.content'),
      icon: null,
      okType: 'danger',
      okButtonProps: {
        style: { backgroundColor: Colors.red, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk() {
        dispatch(RequestAuthAction.Logout());
      },
    });
  };

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <div
          onClick={handleLogout}
          className={`pe-3 ps-1 flex-row d-flex justify-content-start align-items-center ${Styles.dropdown_item}`}
        >
          <Enter />
          <Text className={Styles.logout_text}>{t('navBar.logout')}</Text>
        </div>
      ),
    },
  ];

  return (
    <div
      className={`w-100 position-sticky bg-light d-flex justify-content-between align-items-center ${Styles.header_container}`}
    >
      {validateAuthScreens() ? (
        <>
          <div>
            <img
              className={Styles.logo}
              src={process.env.REACT_APP_COMPANYLOGO}
            />
          </div>
          <div className="flex-row d-flex">
            <div
              role="button"
              className="justify-content-center mx-2 align-items-center d-flex"
            >
              {initialData?.picture ? (
                <img
                  style={{
                    width: '2rem',
                    height: '2rem',
                    objectFit: 'contain',
                    borderRadius: '0.4rem',
                  }}
                  src={initialData?.picture}
                />
              ) : (
                <></>
              )}
            </div>

            <div className="d-flex">
              <div className="d-flex flex-column justify-content-center px-2 pe-5">
                <Text className={Styles.heading_text}>
                  {initialData && initialData?.name}
                </Text>
                <Text className={Styles.logo_heading}>
                  {t('navBar.procuremintHeading')}
                </Text>
              </div>
              <Dropdown
                menu={{ items }}
                placement="bottomRight"
                arrow={{ pointAtCenter: true }}
                trigger={['click']}
                className="cursor_pointer"
              >
                <div className="d-flex px-2 justify-content-center align-items-center">
                  <DownArrow />
                </div>
              </Dropdown>
            </div>
          </div>
        </>
      ) : (
        <img className={Styles.logo} src={process.env.REACT_APP_COMPANYLOGO} />
      )}
    </div>
  );
};

export default NavBar;