import { Typography } from 'antd';
import styles from './upload-image.module.scss';
import { useTranslation } from 'react-i18next';
import { UploadImage } from 'src/assets/svg';

const { Text } = Typography;

interface Props {
  title: string;
}

export const UploadImageField = ({ title }: Props) => {
  const { t } = useTranslation();
  return (
    <div className={styles.user_image_field}>
      <div className="d-flex justify-content-center flex-column align-items-center">
        <Text className={styles.image_placeholder}>
          {t('adminAccount.UploadPicture')}
        </Text>
        <div className="bg-background justify-content-center d-flex py-3 rounded-1 align-items-center px-5">
          <div className="row px-5">
            <div className="col-auto">
              <div className="position-relative ms-3">
                <div
                  className="position-absolute d-flex"
                  style={{ bottom: '0.1rem', left: '0.5rem', right: 0 }}
                >
                  <Text className={styles.svg_text}>
                    {t('adminAccount.jpg')}
                  </Text>
                </div>
                <UploadImage />
              </div>
            </div>
            <div className="col-auto">
              <div className="d-flex flex-column mt-1">
                <Text className={styles.upload_text}>{title}</Text>
                <Text className={styles.inactive_text}>
                  {t('adminAccount.dragAndDropTheFileHereOr')}{' '}
                  <Text className={styles.underline_text}>
                    {t('adminAccount.upload')}
                  </Text>
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
