import { Form, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import Button from '../button';
import { InputForm } from '../input-form';
import { DisplayNotification } from '../notification/notification';
import styles from './styles.module.scss';

const { Text } = Typography;

interface ModalProps {
  closeModal: () => void;
}

export const AddRoleForm = ({ closeModal }: ModalProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const userId = useSelector(getLoginData);
  const onFinish = (val: { groupTitle: string }) => {
    const param = {
      name: val?.groupTitle,
    };

    dispatch(
      RequestAppAction.postManagedUserRole({
        data: param,
        id: userId?.id,
        cbSuccess: () => {
          closeModal();
          DisplayNotification({
            type: 'success',
            message: t('message.success'),
          });
        },
      })
    );
  };

  return (
    <Form onFinish={onFinish} requiredMark={false} name="newGroup">
      <InputForm
        name="groupTitle"
        customLabel={
          <div
            style={{
              marginBottom: '-0.625rem',
            }}
          >
            <Text className={styles.heading}>{t('fields.groupTitle')}</Text>
          </div>
        }
        colon={false}
        rules={[{ required: true, message: t('fields.groupTitleError') }]}
        placeholder={t('fields.groupTitle')}
      />
      <InputForm
        name="description"
        customLabel={
          <div
            style={{
              marginBottom: '-0.625rem',
            }}
          >
            <Text className={styles.heading}>{t('fields.description')}</Text>
          </div>
        }
        colon={false}
        rules={[{ required: true, message: t('fields.descriptionError') }]}
      />
      <div className="justify-content-end mt-3 flex-row d-flex">
        <div className="me-2">
          <Button
            onBtnClick={closeModal}
            buttonType="button"
            title={t('buttons.cancel')}
          />
        </div>
        <div>
          <Button buttonType="submit" title={t('buttons.add')} />
        </div>
      </div>
    </Form>
  );
};
