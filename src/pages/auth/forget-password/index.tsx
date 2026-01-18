import { Form, Typography } from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Check, LoginLogo } from 'src/assets/svg';
import Button from 'src/components/button';
import Heading1 from 'src/components/heading/h1';
import { InputForm } from 'src/components/input-form';
import LoginAuthTemplate from 'src/components/login-auth-template';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import PHTextUnderline from 'src/components/text';
import { getForgetPasswordLoading } from 'src/store/selectors/features/forgetPassword';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;

const ForgetPassword: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [validate, setValidate] = useState(false);
  const dispatch = useDispatch();
  const isLoading = useSelector(getForgetPasswordLoading);

  const onFinish = (val: { username: string }) => {
    const param = {
      email: val?.username,
    };
    if (!isLoading) {
      dispatch(
        RequestAppAction.forgetPassword({
          data: param,
          cbSuccess: () => {
            setValidate(true);
          },
          cbFailure: (e: string) => {
            DisplayNotification({ type: 'error', message: e });
          },
        })
      );
    }
  };

  return (
    <LoginAuthTemplate>
      <div
        className="px-5 mx-0 d-flex align-items-center flex-column justify-content-center"
      >
        {validate ? (
          <>
            <div className="w-100 flex-column d-flex align-items-start gap-5">
              <div className="me-5">
                <LoginLogo />
              </div>
              <div className="flex-column align-items-start d-flex gap-2">
                <Heading1>{t('forget-password.recoverPassword')}</Heading1>
                <div className='my-3'>
                  <Check />
                </div>
                <Text className={styles.title}>{t('forgetPassword.checkMail')}</Text>
                <Text className={styles.parah}>{t('forgetPassword.desc')}</Text>
                <PHTextUnderline
                  onClick={() => {
                    navigate(ROUTES.LOGIN);
                  }}
                  classType="auth-typography"
                >
                  {t('login.signIn')}
                </PHTextUnderline>
              </div>
            </div>
          </>
        ) : (
          <div className="w-100 gap-5 d-flex flex-column px-0 mx-0 my-0">
            <div className="gap-2">
              <LoginLogo />
            </div>
            <div className="flex-column align-items-start d-flex gap-2">
              <Heading1>{t('forget-password.recoverPassword')}</Heading1>
              <Text className={styles.parah} style={{ textAlign: 'start' }}>
                {t('forget-password.recoverPasswordParah')}
              </Text>
            </div>
            <div className="gap-5">
              <Form
                name="forget-password"
                requiredMark={false}
                onFinish={onFinish}
                initialValues={{ remember: false }}
              >
                <InputForm
                  name="username"
                  className={`${styles.forgot_pass_field_width}`}
                  whiteLabel
                  label={t('forget-password.email')}
                  rules={[
                    {
                      required: true,
                      message: t('forget-password.errorEmail'),
                    },
                    { type: 'email', message: t('fields.validEmail') },
                  ]}
                  placeholder={t('forget-password.exampleEmail')}
                  authText
                />

                <div className={`gap-5`}>
                  <div className={`py-4 ${styles.forgot_pass_button_width}`}
                  >
                    <Button
                      buttonType="submit"
                      btnClass="full_btn"
                      loading={isLoading}
                      title={t('buttons.sendMail')}
                    />
                  </div>

                  <div className="gap-2 d-flex">
                    <Text className={styles.signup_text}>
                      {t('login.signInTitle')}{' '}
                    </Text>

                    <PHTextUnderline
                      onClick={() => {
                        navigate(ROUTES.LOGIN);
                      }}
                      classType="auth-typography"
                    >
                      {t('login.signIn')}
                    </PHTextUnderline>
                  </div>
                </div>
              </Form>
            </div>
          </div>
        )}
      </div>
    </LoginAuthTemplate>
  );
};

export default ForgetPassword;
