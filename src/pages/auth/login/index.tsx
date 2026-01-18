import { Form, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { LoginLogo } from 'src/assets/svg';
import Button from 'src/components/button';
import Heading1 from 'src/components/heading/h1';
import { InputForm } from 'src/components/input-form';
import LoginAuthTemplate from 'src/components/login-auth-template';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import PHTextUnderline from 'src/components/text';
import { getLoginLoading } from 'src/store/selectors/features/login';
import RequestAuthAction from 'src/store/slices/authActions';
import styles from './login.module.scss';

const { Text } = Typography;

const Login: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector(getLoginLoading);
  const [form] = useForm();

  const onSubmit = (values: any) => {
    if (!isLoading) {
      form
        .validateFields()
        .then(() => {
          const { email, password } = values;
          dispatch(
            RequestAuthAction.Login({
              email,
              password,
              cbSuccess: () => {
                navigate(ROUTES.DASHBOARD);
              },
              cbFailure: (message: string) => {
                DisplayNotification({
                  type: 'error',
                  message: message,
                });
              },
            })
          );
        })
        .catch(() => {
          form.resetFields();
        });
    }
  };
  return (
    <LoginAuthTemplate>
      <div
        className={`w-100 d-flex justify-content-center flex-column px-5 mx-0`}
      >
        <div>
          <LoginLogo />
        </div>
        <Form
          form={form}
          onFinish={onSubmit}
          name="form"
          className="mt-4"
          requiredMark={false}
          initialValues={{ remember: false }}
        >
          <InputForm
            name="email"
            label={t('login.email')}
            className={`mt-4 ${styles.login_field_width}`}
            whiteLabel
            rules={[{ required: true, message: t('login.errorEmail') }]}
            placeholder={t('login.email')}
            authText
          />
          <InputForm
            name="password"
            className={`mt-3 ${styles.login_field_width}`}
            label={t('login.password')}
            whiteLabel
            rules={[{ required: true, message: t('login.errorPassword') }]}
            placeholder={t('login.password')}
            type="password"
            authText
          />
          <div className="py-4 cursor_pointer mt-0">
            <PHTextUnderline
              onClick={() => {
                navigate(ROUTES.FORGET_PASSWORD);
              }}
              classType="auth-typography"
            >
              {t('login.forgetPassword')}
            </PHTextUnderline>
          </div>
          <div
            className={`d-flex align-items-flex-start pb-5 flex-column gap-0`}
          >
            <div className={`pt-1 g-1 ${styles.login_btn_width}`}>
              <Button
                buttonType="submit"
                btnClass="full_btn"
                title={t('login.signIn')}
                loading={isLoading}
              />

              <div className="py-4 gap-3 d-flex justify-content-center align-items-center">
                <Text className={styles.signup_text}>
                  {t('login.signupTitle')}{' '}
                </Text>

                <PHTextUnderline
                  onClick={() => {
                    navigate(ROUTES.SIGNUP);
                  }}
                  classType="auth-typography"
                >
                  {t('login.signUp')}
                </PHTextUnderline>
              </div>
            </div>
          </div>
        </Form>
      </div>
    </LoginAuthTemplate>
  );
};

export default Login;
