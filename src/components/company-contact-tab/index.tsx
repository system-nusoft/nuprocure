import { Form, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PhoneNumberRegex } from 'src/constants/constants';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';
const { Text } = Typography;

interface CompanyContactProps {
  onFinishCompanyContact?: any;
  initialValues: any;
}

const CompanyContactTab = ({
  onFinishCompanyContact,
  initialValues,
}: CompanyContactProps) => {
  const { t } = useTranslation();
  const [form] = useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        contactName: initialValues?.contactName,
        jobTitle: initialValues?.contactTitle,
        phone: initialValues?.contactPhone,
        mobile: initialValues?.contactMobile,
        contactEmail: initialValues?.contactEmail,
      });
    } else {
      form.resetFields();
    }
  }, [initialValues]);

  return (
    <>
      <Form
        id="2"
        name="form"
        form={form}
        onFinish={onFinishCompanyContact}
        initialValues={{ remember: false }}
        requiredMark={false}
      >
        <div className="row">
          <div className="col-lg-3">
            <InputForm
              name="contactName"
              style={{ marginTop: '-0.625rem', width: '22.125rem' }}
              customLabel={
                <div
                  style={{
                    marginBottom: '-0.625',
                  }}
                >
                  <Text className={styles.form_title}>{t('fields.name')}</Text>
                </div>
              }
              colon={false}
              rules={[{ required: true, message: t('fields.nameError') }]}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-auto">
            <InputForm
              name="jobTitle"
              style={{ width: '19.625rem' }}
              customLabel={
                <div
                  style={{
                    marginBottom: -10,
                  }}
                >
                  <Text className={styles.form_title}>
                    {t('fields.jobTitle')}
                  </Text>
                </div>
              }
              colon={false}
              rules={[{ required: true, message: t('fields.jobTitleError') }]}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-auto">
            <InputForm
              name="phone"
              style={{ width: '16.188rem' }}
              customLabel={
                <div
                  style={{
                    marginBottom: '-0.625rem',
                  }}
                >
                  <Text className={styles.form_title}>{t('fields.phone')}</Text>
                </div>
              }
              mobileNumber
              colon={false}
              rules={[
                { required: true, message: t('fields.phoneError') },
                {
                  message: t('fields.validPhone'),
                  pattern: PhoneNumberRegex,
                },
              ]}
            />
          </div>
          <div className="col-auto">
            <InputForm
              name="mobile"
              style={{ width: '16.188rem' }}
              mobileNumber
              customLabel={
                <div
                  style={{
                    marginBottom: '-0.625rem',
                  }}
                >
                  <Text className={styles.form_title}>
                    {t('fields.mobile')}
                  </Text>
                </div>
              }
              colon={false}
              rules={[
                { required: true, message: t('fields.mobileError') },
                {
                  message: t('fields.validMobile'),
                  pattern: PhoneNumberRegex,
                },
              ]}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-auto">
            <InputForm
              name="contactEmail"
              style={{ width: '19.625rem' }}
              customLabel={
                <div
                  style={{
                    marginBottom: '-0.625rem',
                  }}
                >
                  <Text className={styles.form_title}>{t('fields.email')}</Text>
                </div>
              }
              colon={false}
              rules={[
                { required: true, message: t('fields.emailError') },
                {
                  type: 'email',
                  message: t('fields.validEmail'),
                },
              ]}
            />
          </div>
        </div>
      </Form>
    </>
  );
};

export default CompanyContactTab;
