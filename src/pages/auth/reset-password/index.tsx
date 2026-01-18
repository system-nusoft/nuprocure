import { Form, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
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
import { PASSWORDREGEX } from 'src/constants/constants';
import { getResetPasswordLoading } from 'src/store/selectors/features/resetPassword';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';
const { Text } = Typography;

interface state {
  token: string | null;
  userId: string | null;
}
const ResetPassword: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector(getResetPasswordLoading);
  const [form] = useForm();
  const [state, setState] = useState<state>({
    token: '',
    userId: '',
  });

  const verify = () => {
    const url = window.location.pathname;
    const userIdMatch = url.match(/userId=([^&]+)/);
    const tokenMatch = url.match(/token=([^&]+)/);
    const userId = userIdMatch ? userIdMatch[1] : null;
    const token = tokenMatch ? tokenMatch[1] : null;

    dispatch(
      RequestAppAction.verifyToken({
        userId: userId,
        token: token,
        cbFailure: () => {
          navigate(ROUTES.TOKEN_EXPIRED);
        },
      })
    );

    setState({ userId: userId, token: token });
  };

  useEffect(() => {
    verify();
  }, []);

  const onFinish = (val: { password: string }) => {
    const param = {
      password: val?.password,
      token: state?.token,
    };

    if (!isLoading) {
      dispatch(
        RequestAppAction.resetPassword({
          data: param,
          userId: state.userId,
          cbSuccess: () => {
            DisplayNotification({ type: 'success', message: 'Success' });
            setTimeout(() => {
              navigate(ROUTES.LOGIN);
            }, 2000);
          },
          cbFailure: (e: string) => {
            DisplayNotification({ type: 'error', message: e });
          },
        })
      );
    }
  };

  const comparePasswords = () => {
    const debounceTimeout = setTimeout(() => {
      const val = form.getFieldValue('password');
      const confirmPass = form.getFieldValue('confirmPassword');

      if (val !== confirmPass && confirmPass?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: [t('message.passwordDoNotMatch')],
          },
        ]);
      }

      if (val === confirmPass && confirmPass?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: undefined,
          },
        ]);
      }

      if (!PASSWORDREGEX.test(val) && val?.length > 0) {
        form.setFields([
          {
            name: 'confirmPassword',
            errors: [t('message.passwordRegexError')],
          },
        ]);
      }
    }, 500);

    return () => {
      clearTimeout(debounceTimeout);
    };
  };

  return (
    <LoginAuthTemplate>
      <div className="px-4 w-100 mx-0 d-flex gap-3 align-items-center flex-column justify-content-center">
        <div className="d-flex flex-column">
          <LoginLogo />
          <Heading1>{t('recover-password.title')}</Heading1>
        </div>
        <div className="d-flex w-50 ms-5">
          <Text className={styles.parah}>{t('signUp.passwordHelper')}</Text>
        </div>
        <Form
          name="recover-password"
          requiredMark={false}
          form={form}
          onFinish={onFinish}
          className="w-50 ms-5"
        >
          <InputForm
            name="password"
            type="password"
            label={t('fields.password')}
            whiteLabel
            rules={[{ required: true, message: t('fields.passwordError') }]}
            placeholder={t('fields.password')}
            onChange={comparePasswords}
          />

          <InputForm
            name="confirmPassword"
            label={t('fields.confirmPassword')}
            type="password"
            whiteLabel
            rules={[{ required: true, message: t('fields.passwordError') }]}
            placeholder={t('fields.password')}
            onChange={comparePasswords}
          />

          <div
            className={`d-flex align-items-flex-start pt-4  pb-5 flex-column gap-0`}
          >
            <div className={'pt-3 gap-1'}>
              <Button
                buttonType="submit"
                btnClass="full_btn"
                loading={isLoading}
                title={t('buttons.setPassword')}
              />
            </div>
          </div>
        </Form>
      </div>
    </LoginAuthTemplate>
  );
};

export default ResetPassword;
