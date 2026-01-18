import { Checkbox, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;

export const OrderingAndQty = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-2 px-1 d-flex justify-content-between  row mb-4 mt-0 ">
      <div className="col-6 ">
        <div className="w-100 h-100 p-3 bg-background rounded-1">
          <Text className={styles.heading}>{t('product.ordering')}</Text>
          <div className="my-2">
            <Text className={styles.desc}>{t('product.orderingDesc')}</Text>
          </div>

          <div className="row pt-2">
            <div className="col-auto">
              <Checkbox>
                <Text className={styles.checkBox_heading}>
                  {t('product.rfq')}
                </Text>
              </Checkbox>
            </div>
            <div className="col-auto">
              <Checkbox>
                <Text className={styles.checkBox_heading}>
                  {t('product.directOrder')}
                </Text>
              </Checkbox>
            </div>
          </div>
        </div>
      </div>
      <div className="col-6">
        <div className="w-100 bg-background p-3 rounded-1">
          <Text className={styles.heading}>{t('product.availiblity')}</Text>

          <div className="col-4">
            <InputForm label={t('product.MinimumOrderQty')} />
          </div>
        </div>
      </div>
    </div>
  );
};
