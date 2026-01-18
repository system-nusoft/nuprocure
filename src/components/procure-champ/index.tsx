import { Form, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './styles.module.scss';

import PhDropDown from '../dropdown';
import { InputForm } from '../input-form';

const { Text } = Typography;

export const ProcureChamp = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-background rounded-2 mx-4 p-3 pb-2 mb-4 mt-3">
      <Text className={styles.heading}>{t('proposal.procureChamp')}</Text>
      <div className="mt-2">
        <div className="row pb-3">
          <div className="col-6">
            <Form.Item
              required={false}
              name="field"
              labelCol={{ span: 24 }}
              rules={[{ required: true, message: t('fields.fieldError') }]}
              label={
                <div className={styles.label_div}>
                  <Text className={styles.form_label}>
                    {t('proposal.deptName')}
                  </Text>
                </div>
              }
            >
              <PhDropDown value="test" options={[{ value: '1', label: '1' }]} />
            </Form.Item>
          </div>
          <div className="col-6">
            <InputForm name="qty" label={t('proposal.email')} />
          </div>
        </div>
      </div>
    </div>
  );
};
