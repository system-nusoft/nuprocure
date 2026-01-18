import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import Button from '../button';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;

interface passwordProps {
  setPasswordView: any;
  passwordView: boolean;
  comparePasswords: () => void;
}

export const ChangePassword = ({
  setPasswordView,
  passwordView,
  comparePasswords,
}: passwordProps) => {
  const { t } = useTranslation();

  return (
    <div className="bg-background border border-lightBorder rounded-2 px-2">
      <InputForm
        name="currentPassword"
        label={t('fields.currentPassword')}
        type="password"
        rules={[
          {
            required: passwordView,
            message: t('fields.errorPassword'),
          },
        ]}
      />
      <InputForm
        onChange={comparePasswords}
        name="newPassword"
        label={t('fields.newPassword')}
        type="password"
        rules={[{ required: passwordView, message: t('signUp.errorPassword') }]}
      />
      <div className="d-flex py-2 px-1">
        <Text className={styles.password_text}>
          {t('accounts.passwordDescription')}
        </Text>
      </div>
      <InputForm
        onChange={comparePasswords}
        name="confirmPassword"
        label={t('fields.confirmPassword')}
        type="password"
        rules={[
          {
            required: passwordView,
            message: t('signUp.errorConfirmPassword'),
          },
        ]}
      />
      <div className="row d-flex justify-content-between py-3">
        <div className="col-auto ">
          <Button
            onBtnClick={() => setPasswordView(false)}
            title={t('buttons.cancel')}
            btnClass="white_btn"
            buttonType="button"
          />
        </div>
        <div className="col-auto">
          <Button
            buttonType="submit"
            title={t('buttons.updatePassword')}
            btnClass="filled_btn"
          />
        </div>
      </div>
    </div>
  );
};