import { Form, Input, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import styles from './styles.module.scss';

const { Text } = Typography;

interface props {
  heading: string;
}
export const ProductDetailDesc = ({ heading }: props) => {
  const { t } = useTranslation();

  return (
    <div className="bg-background rounded-2 mx-4 p-3 pb-2  my-4 ">
      <Text className={styles.heading}>{heading}</Text>
      <div className="row">
        <div className="col-12 mt-2">
          <Form.Item
            name="longDesc"
            rules={[{ required: true, message: t('fields.descriptionError') }]}
            labelCol={{ span: 24 }}
          >
            <Input.TextArea
              className={styles.textAreaHeight}
              style={{ resize: 'none' }}
            />
          </Form.Item>
        </div>
      </div>
    </div>
  );
};
