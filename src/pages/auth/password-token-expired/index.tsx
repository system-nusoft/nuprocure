import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Button from 'src/components/button';
import { ROUTES } from 'src/components/side-bar/types';
import PHTextUnderline from 'src/components/text';
import styles from './styles.module.scss';
const { Text } = Typography;

const TokenExpired: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className={`${styles.background} w-100 position-relative p-0 h-100`}>
      <div className="flex-column w-100  h-100 d-flex justify-content-center align-items-center">
        <div
          style={{ zIndex: 1 }}
          className="col-4 pb-5 d-flex flex-column justify-content-center align-items-center g-5"
        >
          <div className="py-5">
            <img
              className={styles.approval_image}
              src={require('../../../assets/images/token-expired.gif')}
            />
          </div>
          <Text className={styles.heading}>
            {t('expiredPassword.linkExpired')}
          </Text>
          <div className="pt-0">
            <Text className={styles.password_helper_text}>
              {t('expiredPassword.description1')}{' '}
              <PHTextUnderline
                onClick={() => {
                  navigate(ROUTES.FORGET_PASSWORD);
                }}
                classType="typography"
              >
                {t('expiredPassword.resetPassword')}
              </PHTextUnderline>
              {'  '}
              {t('expiredPassword.description2')}
            </Text>
          </div>
          <div className="col-6 mt-5">
            <Button
              onBtnClick={() => {
                navigate(ROUTES.LOGIN);
              }}
              btnClass="full_btn"
              title={t('login.signIn')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenExpired;
