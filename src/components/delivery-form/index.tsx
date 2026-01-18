import { Form, Switch, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import PhDropDown from '../dropdown';
import styles from './styles.module.scss';

const { Text } = Typography;
export const DeliveryForm = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-background rounded-2 mx-4 p-3 pb-2  my-4 ">
      <Text className={styles.heading}>{t('product.detailedDescription')}</Text>
      <div className="my-2">
        <Text className={styles.desc}>
          {t('product.isDeliveredBySupplier')}
        </Text>
      </div>
      <div className="mb-2">
        <Switch />
      </div>
      <div className="row">
        <div className="col-2">
          <Form.Item
            required={false}
            name="deliveryLocation"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.deliveryLocation') }]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.deliveryLocation')}
                </Text>
              </div>
            }
          >
            <PhDropDown value="test" options={[{ value: '1', label: '1' }]} />
          </Form.Item>
        </div>
      </div>
    </div>
  );
};
