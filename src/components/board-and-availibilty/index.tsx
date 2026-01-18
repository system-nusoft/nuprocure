import { Switch, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;

export const BoardAndAvailiblity = () => {
  const { t } = useTranslation();
  return (
    <div className="mx-2 px-1 d-flex justify-content-between  row mb-4 mt-0 ">
      <div className="col-6 ">
        <div className="w-100 p-3 bg-background rounded-1">
          <Text className={styles.heading}>{t('product.sampleBoard')}</Text>
          <div className="my-2">
            <Text className={styles.desc}>{t('product.sampleBoardDesc')}</Text>
          </div>
          <div className="mb-2">
            <Switch />
          </div>
          <div className="col-4">
            <InputForm label={t('product.sampleBoardPrice')} />
          </div>
        </div>
      </div>
      <div className="col-6">
        <div className="w-100 bg-background p-3 rounded-1">
          <Text className={styles.heading}>{t('product.availiblity')}</Text>
          <div className="my-2">
            <Text className={styles.desc}>{t('product.inStock')}</Text>
          </div>
          <div className="mb-2">
            <Switch />
          </div>
          <div className="col-4">
            <InputForm label={t('product.sampleBoardPrice')} />
          </div>
        </div>
      </div>
    </div>
  );
};
