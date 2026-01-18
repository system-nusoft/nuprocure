import { Form, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;

interface companyTabProps {
  onFinishExperiance: any;
  initialValues?: any;
}

const OnboardingBussinessExperiance = ({
  onFinishExperiance,
  initialValues,
}: companyTabProps) => {
  const { t } = useTranslation();
  const [form] = useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldValue(
        'healthCareorRelevantExperience',
        initialValues?.healthCare
      );
    }
  }, [initialValues]);

  return (
    <div>
      <Form
        onFinish={onFinishExperiance}
        form={form}
        id="4"
        initialValues={{ remember: false }}
        name="form"
        layout="vertical"
        scrollToFirstError
        requiredMark={false}
      >
        <div style={{ marginTop: '-1.2rem' }} className="row">
          <div className="col-lg-auto">
            <InputForm
              style={{ width: '18.563rem' }}
              name="healthCareorRelevantExperience"
              className={styles.remove_margin_top}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.healthCareorRelevantExperience')}
                  </Text>
                </div>
              }
              colon={false}
            />
          </div>
        </div>
      </Form>
    </div>
  );
};

export default OnboardingBussinessExperiance;
