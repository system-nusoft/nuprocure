import { Form, Input, Spin } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { getBroadcastLoading } from 'src/store/selectors/features/broadcastSelector';
import { conversationsLoading } from 'src/store/selectors/features/conversations';
import Button from '../button';
import { PhModal } from '../modal';
import styles from './styles.module.scss';

interface props {
  onFinish: (res: any) => void;
  onClose?: () => void;
}

const { TextArea } = Input;

const BroadcastModal = forwardRef(({ onFinish, onClose }: props, ref) => {
  const { t } = useTranslation();
  const [form] = useForm();
  const isLoading = useSelector(getBroadcastLoading);
  const isLoadingConversations = useSelector(conversationsLoading);

  return (
    <PhModal
      onClose={() => {
        form.setFieldValue('message', '');
      }}
      ref={ref}
    >
      <Spin
        className={`${styles.spin} h-100`}
        spinning={isLoading || isLoadingConversations}
      >
        <Form
          onFinish={(val) => {
            onFinish(val);
            form.setFieldValue('message', '');
          }}
          name="sendInvite"
          form={form}
        >
          <div className="mt-4">
            <Form.Item
              rules={[{ required: true, message: t('fields.msgError') }]}
              name={'message'}
            >
              <TextArea
                placeholder={t('fields.sendMessage')}
                autoSize={{ minRows: 3, maxRows: 5 }}
              />
            </Form.Item>
          </div>
          <div className="col-auto mt-4 d-flex justify-content-end">
            <div className="me-2">
              <Button
                onBtnClick={onClose}
                btnClass="white_btn"
                buttonType="button"
                title={t('buttons.cancel')}
              />
            </div>
            <Button buttonType="submit" title={t('buttons.send')} />
          </div>
        </Form>
      </Spin>
    </PhModal>
  );
});

export default BroadcastModal;
