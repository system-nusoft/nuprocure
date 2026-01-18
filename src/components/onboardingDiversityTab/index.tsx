import { Checkbox, Form, Select, SelectProps, Tag, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CloseCircle } from 'src/assets/svg';
import { filterOption } from 'src/constants/constants';
import { OWNER_GENDER, RACE } from 'src/constants/status-types';
import Colors from 'src/themes/colors';
import styles from './styles.module.scss';

const { Option } = Select;
const { Text } = Typography;

interface companyTabProps {
  onFinishDiversity: any;
  initialValues?: any;
  setDiversity: any;
  diversity?: any;
}

type TagRender = SelectProps['tagRender'];

const OnboardingDiversityTab = ({
  onFinishDiversity,
  initialValues,
  setDiversity,
}: companyTabProps) => {
  const { t } = useTranslation();
  const [form] = useForm();
  const [values, setValues] = useState<any>([]);

  useEffect(() => {
    form.setFieldsValue({
      ownerGender: initialValues?.ownerGender,
      diversityClassificationDetails: initialValues?.sdi,
      ownerEthnicityClassification: initialValues?.ownerEthnicity,
    });
    setValues(initialValues?.sdi || []);
  }, [initialValues]);

  const options = [
    {
      name: 'African American',
      id: 1,
    },
    {
      name: 'Native American',
      id: 2,
    },
    {
      name: 'Hispanic American',
      id: 3,
    },
    {
      name: 'Asia Pacific American',
      id: 4,
    },
    {
      name: 'Unknown Minority',
      id: 5,
    },
    {
      name: 'Women Owned',
      id: 6,
    },

    {
      name: 'LGBTQ',
      id: 7,
    },

    {
      name: 'Disabled Veteran',
      id: 8,
    },
  ];

  const tagRender: TagRender = (props) => {
    const { label, value, closable, onClose } = props;
    return (
      <Tag
        color={Colors.grey}
        closable={closable}
        onClose={() => {
          setValues(values.filter((i: string) => i !== value));
        }}
        closeIcon={<CloseCircle />}
        style={{ marginInlineEnd: 4, color: Colors.black, fontWeight: '300' }}
      >
        {`${label}`?.split(' ')[0]}
      </Tag>
    );
  };

  const race = Object.values(RACE).map((i) => ({
    label: i,
    value: i,
  }));

  const gender = Object.values(OWNER_GENDER).map((i) => ({
    label: i,
    value: i,
  }));

  useEffect(() => {
    setDiversity(values);
    form.setFieldValue('diversityClassificationDetails', values);
  }, [values]);

  return (
    <div>
      <Form
        onFinish={onFinishDiversity}
        form={form}
        id="3"
        scrollToFirstError
        layout="vertical"
        initialValues={{ remember: false }}
        name="form"
        requiredMark={false}
      >
        <div style={{ marginTop: '-1.2rem' }} className="row">
          <div className="col-lg-auto">
            <Form.Item
              style={{ width: '18.563rem' }}
              name="ownerGender"
              colon={false}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.ownerGender')}
                  </Text>
                </div>
              }
            >
              <Select
                filterOption={filterOption}
                showSearch
                allowClear
                onClear={() => {
                  form.setFieldValue('ownerGender', null);
                }}
                options={gender}
              />
            </Form.Item>
          </div>
          <div className="col-lg-auto">
            <Form.Item
              style={{ width: '21.563rem' }}
              name="diversityClassificationDetails"
              labelCol={{ span: 24 }}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.diversityClassificationDetails')}
                  </Text>
                </div>
              }
            >
              <Select
                allowClear
                showSearch
                mode="multiple"
                maxTagCount="responsive"
                onClear={() => {
                  setValues([]);
                }}
                tagRender={tagRender}
                value={values}
                onChange={(value) => setValues(value)}
                filterOption={filterOption}
                optionRender={(menu: any) => (
                  <div className="row">
                    <div className="col-auto d-flex">
                      <Checkbox
                        checked={
                          values?.length > 0 && values.includes(menu?.value)
                        }
                      />
                      <div className={`col-auto mx-2 ${styles.drop_down_text}`}>
                        {menu?.label}
                      </div>
                    </div>
                  </div>
                )}
                options={options.map((item: { name: string }) => ({
                  label: item.name,
                  value: item.name,
                }))}
              />
            </Form.Item>
          </div>
          <div className="col-lg-auto">
            <Form.Item
              style={{ width: '18.563rem' }}
              name="ownerEthnicityClassification"
              colon={false}
              label={
                <div className={styles.remove_margin_bottom}>
                  <Text className={styles.form_title}>
                    {t('fields.ownerEthnicityClassification')}
                  </Text>
                </div>
              }
            >
              <Select
                filterOption={filterOption}
                showSearch
                allowClear
                onClear={() => {
                  form.setFieldValue('ownerEthnicityClassification', null);
                }}
                options={race}
              />
            </Form.Item>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default OnboardingDiversityTab;
