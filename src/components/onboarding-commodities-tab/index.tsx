import { Form, Select, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { filterOption, PhoneNumberRegex } from 'src/constants/constants';
import { LEGAL_STRUCTURE } from 'src/constants/status-types';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;
const { Option } = Select;

interface companyTabProps {
  onFinishCommodities: any;
  initialValues?: any;
}

const OnboardingCommoditiesTab = ({
  onFinishCommodities,
  initialValues,
}: companyTabProps) => {
  const { t } = useTranslation();
  const [form] = useForm();

  useEffect(() => {
    form.setFieldsValue({
      contactName: initialValues?.contactName,
      jobTitle: initialValues?.contactTitle,
      phone: initialValues?.contactPhone,
      mobile: initialValues?.contactMobile,
      contactEmail: initialValues?.contactEmail,
      legalCompanyStructure: initialValues?.legalStructure,
      companyOwnership: initialValues?.companyOwnership,
      ownerDetails: initialValues?.ownerDetail,
      annualSales: initialValues?.annualSales,
      naicsCode: initialValues?.naicsCode,
    });
  }, [initialValues]);

  const arr = Object.values(LEGAL_STRUCTURE).map((i) => ({
    label: i,
    value: i,
  }));

  return (
    <div>
      <Form
        onFinish={onFinishCommodities}
        form={form}
        id="2"
        scrollToFirstError
        layout="vertical"
        initialValues={{ remember: false }}
        name="form"
        requiredMark={false}
      >
        <div style={{ marginTop: '-1.2rem' }} className="row  d-flex">
          <div className="col-lg-auto">
            <InputForm
              name="contactName"
              style={{ width: '18.563rem' }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>{t('fields.name')}*</Text>
                </div>
              }
              rules={[{ required: true, message: t('fields.nameError') }]}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              name="phone"
              mobileNumber
              style={{ width: '18.563rem' }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.phone')}*
                  </Text>
                </div>
              }
              colon={true}
              rules={[
                { required: true, message: t('fields.phoneError') },
                {
                  message: t('fields.validPhone'),
                  pattern: PhoneNumberRegex,
                },
              ]}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              name="mobile"
              style={{ width: '18.563rem' }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.mobile')}*
                  </Text>
                </div>
              }
              mobileNumber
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
          <div className="col-lg-auto">
            <InputForm
              name="jobTitle"
              style={{ width: '18.563rem' }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.jobTitle')}*
                  </Text>
                </div>
              }
              colon={false}
              rules={[{ required: true, message: t('fields.jobTitleError') }]}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              name="contactEmail"
              style={{ width: '18.563rem' }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.email')}*
                  </Text>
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
          <div className="col-lg-auto">
            <Form.Item
              style={{ width: '18.563rem' }}
              name="legalCompanyStructure"
              colon={false}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.legalCompanyStructure')}
                  </Text>
                </div>
              }
            >
              <Select
                filterOption={filterOption}
                showSearch
                allowClear
                onClear={() => {
                  form.setFieldValue('legalCompanyStructure', null);
                }}
                options={arr}
              />
            </Form.Item>
          </div>

          <div className="col-lg-auto">
            <InputForm
              style={{ width: '18.563rem' }}
              name="companyOwnership"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.companyOwnership')}
                  </Text>
                </div>
              }
              colon={false}
            />
          </div>

          <div className="col-lg-auto">
            <InputForm
              style={{ width: '18.563rem' }}
              name="ownerDetails"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.ownerDetails')}
                  </Text>
                </div>
              }
              colon={false}
            />
          </div>
          <div className="col-lg-auto">
            <InputForm
              style={{ width: '18.563rem' }}
              name="annualSales"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.annualSales')}
                  </Text>
                </div>
              }
              colon={false}
            />
          </div>
          <div className="col-auto">
            <InputForm
              style={{ width: '18.563rem' }}
              name="naicsCode"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.naicsCode')}
                  </Text>
                </div>
              }
              colon={true}
            />
          </div>
        </div>
      </Form>
    </div>
  );
};

export default OnboardingCommoditiesTab;
