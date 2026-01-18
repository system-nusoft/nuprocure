import { Form, Typography } from 'antd';
import styles from './tab.module.scss';
import { useTranslation } from 'react-i18next';
import PHInput from '../input';
import { UploadImageField } from '../image-upload-field';

const { Text } = Typography;

export const BussinessInfoTab = () => {
  const { t } = useTranslation();

  return (
    <div className="h-100">
      <Text className={styles.tabs_heading}>
        {t('adminAccount.businessInformation')}
      </Text>
      <Form style={{ marginTop: '-1rem' }}>
        <div className="row">
          <div className="col-6">
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.legalCompanyName')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.country/region')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.bussinessRegistrationNumber')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.state')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.location')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.personInChargePhoneNumber')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <div className="pt-1">
              <UploadImageField title={t('adminAccount.frontSide')} />
            </div>
          </div>
          <div className="col-6">
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.address')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.personInCharge')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.socialSecurityNumber')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.area')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.idType')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <Form.Item
              name="username"
              className={styles.form}
              label={
                <span className={styles.form_label}>
                  {t('adminAccount.personInChargeEmail')}
                </span>
              }
              labelCol={{ span: 24 }}
              colon={false}
            >
              <PHInput placeholder={t('adminAccount.input')} />
            </Form.Item>
            <div className="pt-1">
              <UploadImageField title={t('adminAccount.backSide')} />
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
};
