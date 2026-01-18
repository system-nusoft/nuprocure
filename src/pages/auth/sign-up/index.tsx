import { Form, Radio, RadioChangeEvent, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Agreement, DeliveryBox, LoginLogo } from 'src/assets/svg';
import Button from 'src/components/button';
import Heading1 from 'src/components/heading/h1';
import { InputForm } from 'src/components/input-form';
import LoginAuthTemplate from 'src/components/login-auth-template';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { PASSWORDREGEX } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { getLoginData } from 'src/store/selectors/features/login';
import { getSiguptLoading } from 'src/store/selectors/features/signup';
import RequestAuthAction from 'src/store/slices/authActions';
import { clearLoginData } from 'src/store/slices/features/auth';
import Colors from 'src/themes/colors';
import styles from './sign-up.module.scss';
const { Text } = Typography;

const SignUp: React.FC = () => {
  const [value, setValue] = useState(1);
  const [view, setView] = useState(1);
  const { t } = useTranslation();
  const [form] = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoading = useSelector(getSiguptLoading);
  const user = useSelector(getLoginData);
  const onChange = (e: RadioChangeEvent) => {
    setValue(e.target.value);
  };

  const boxes = [
    {
      icon: (val: number) => (
        <Agreement fill={value !== val ? Colors.darkGrey : Colors.primary} />
      ),
      value: 1,
      title: t('signUp.buyer'),
    },
    {
      icon: (val: number) => (
        <DeliveryBox fill={value !== val ? Colors.darkGrey : Colors.primary} />
      ),
      value: 2,
      title: t('signUp.supplier'),
    },
  ];

  useEffect(() => {
    if (user?.id) {
      dispatch(clearLoginData());
    }
  }, []);

  const onFinish = (values: any) => {
    if (!isLoading) {
      const { email, name, confirmPassword, newPassword } = values;

      if (confirmPassword === newPassword) {
        dispatch(
          RequestAuthAction.signup({
            email: email,
            name: name,
            password: newPassword,
            type: value === 1 ? ROLES.BUYER : ROLES.SUPPLIER,
            referenceId: '',
            cbSuccess: (data: { id: string }) => {
              DisplayNotification({
                type: 'success',
                message: t('message.success'),
              });

              setTimeout(() => {
                navigate(ROUTES.ONBOARDING, {
                  state: {
                    id: data?.id,
                    type: value === 1 ? ROLES.BUYER : ROLES.SUPPLIER,
                  },
                });
              }, 2000);
            },
            cbFailure: (message: string) => {
              DisplayNotification({
                type: 'error',
                message: message,
              });
            },
          })
        );
      } else {
        DisplayNotification({
          type: 'error',
          message: t('message.passwordDoNotMatch'),
        });
      }
    }
  };

  const comparePasswords = () => {
    const debounceTimeout = setTimeout(() => {
      const val = form.getFieldValue('newPassword');
      const confirmPass = form.getFieldValue('confirmPassword');

      if (!PASSWORDREGEX.test(val) && val?.length > 0) {
        form.setFields([
          {
            name: 'newPassword',
            errors: [t('message.passwordRegexError')],
          },
        ]);
      } else {
        form.setFields([
          {
            name: 'newPassword',
            errors: undefined,
          },
        ]);
      }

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
    }, 500);

    return () => {
      clearTimeout(debounceTimeout);
    };
  };

  return (
    <LoginAuthTemplate>
      <div className="px-5 mx-0 d-flex align-items-center flex-column justify-content-center">
        <div className="w-100 mb-3">
          <div>
            <LoginLogo />
          </div>
          <Heading1>{t('signUp.title')}</Heading1>
        </div>
        {view === 1 ? (
          <>
            <div className="w-100 mt-5">
              <Radio.Group
                buttonStyle="solid"
                onChange={onChange}
                value={value}
                className="row d-flex justify-content-around w-100 h-100"
              >
                {boxes.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setValue(item.value);
                    }}
                    className="col-6"
                  >
                    <div
                      style={{ height: '10rem', maxWidth: '12.5rem' }}
                      className={`cursor_pointer border ${value !== item.value
                        ? 'border-taleGreenText'
                        : 'border-primary bg-white'
                        } rounded-1 d-flex align-items-center justify-content-center`}
                    >
                      {item.icon(item.value)}
                    </div>
                    <div className="mt-2">
                      <Radio className="ant-radio-checked" value={item.value} />
                      <Text
                        className={`cursor_pointer ${value === item.value
                          ? styles.selected_text_color
                          : styles.unselected_text_color
                          }`}
                      >
                        {item.title}
                      </Text>
                    </div>
                  </div>
                ))}
              </Radio.Group>
            </div>
            <div className="flex-row mt-5 justify-content-between w-100 d-flex">
              <Button
                onBtnClick={() => navigate(ROUTES.LOGIN)}
                btnClass="outlined_btn"
                title={t('buttons.cancel')}
              />
              <div className="pe-4">
                <Button
                  onBtnClick={() => setView(2)}
                  btnClass="filled_btn"
                  title={t('buttons.continue')}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-100 gap-5 d-flex justify-content-start">
              <Form
                form={form}
                name="form"
                onFinish={onFinish}
                requiredMark={false}
              >
                <InputForm
                  name="name"
                  className={`${styles.signup_field_width}`}
                  label={t('signUp.name')}
                  whiteLabel
                  rules={[{ required: true, message: t('signUp.errorName') }]}
                  placeholder={t('signUp.name')}
                  authText
                />
                <InputForm
                  name="email"
                  className={`${styles.signup_field_width}`}
                  label={t('signUp.email')}
                  whiteLabel
                  rules={[{ required: true, message: t('signUp.errorEmail') }]}
                  placeholder={t('signUp.email')}
                  authText
                />
                <InputForm
                  name="newPassword"
                  className={`${styles.signup_field_width}`}
                  onChange={() => comparePasswords()}
                  label={t('signUp.password')}
                  whiteLabel
                  type="password"
                  rules={[
                    { required: true, message: t('signUp.errorPassword') },
                  ]}
                  placeholder={t('signUp.password')}
                  authText
                />
                <div className="w-75">
                  <Text className={styles.password_helper_text}>
                    {t('signUp.passwordHelper')}
                  </Text>
                </div>
                <InputForm
                  className={`${styles.signup_field_width}`}
                  onChange={() => comparePasswords()}
                  name="confirmPassword"
                  label={t('signUp.confirmPassword')}
                  whiteLabel
                  type="password"
                  rules={[
                    {
                      required: true,
                      message: t('signUp.errorConfirmPassword'),
                    },
                  ]}
                  placeholder={t('signUp.confirmPassword')}
                  authText
                />

                <div className="flex-row w-75 justify-content-between d-flex mt-5">
                  <Button
                    onBtnClick={() => setView(1)}
                    btnClass="outlined_btn"
                    buttonType="button"
                    title={t('buttons.cancel')}
                  />
                  <Button
                    btnClass="filled_btn"
                    loading={isLoading}
                    title={t('buttons.continue')}
                  />
                </div>
              </Form>
            </div>
          </>
        )}
      </div>
    </LoginAuthTemplate>
  );
};

export default SignUp;
