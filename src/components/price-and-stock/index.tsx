import { Typography } from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../button';
import styles from './styles.module.scss';

import { InputForm } from '../input-form';

const { Text } = Typography;

interface setBulk {
  bulk: any;
}

export const PriceAndStock = ({ bulk }: setBulk) => {
  const [prices, setPrices]: any = useState([]);
  const { t } = useTranslation();

  const onAdd = () => {
    const len = prices.length;

    setPrices((pre: any) => [
      ...pre,
      { [`upper_${len}`]: '', [`lower_${len}`]: '', [`price_${len}`]: '' },
    ]);
  };

  const remove = (ind: number) => {
    const updatedItems = [...prices.slice(0, ind), ...prices.slice(ind + 1)];
    setPrices(updatedItems);
  };

  return (
    <div className="bg-background rounded-2 mx-4 p-3 pb-2 mb-4 mt-0 ">
      <Text className={styles.heading}>{t('product.price&Stock')}</Text>
      <div className="mt-2">
        <div className="row pb-3">
          <div className="col-6">
            <InputForm name="price" label="Price" />
          </div>
          <div className="col-6">
            <InputForm name="qty" label="Quantity" />
          </div>
        </div>
        {bulk &&
          <div className="my-3">
            <Button onBtnClick={onAdd} title="Add Price" />
          </div>
        }
        {prices?.map((i: any, index: number) => (
          <div className="row pb-3">
            <div className="col-3">
              <InputForm name={i?.[`upper_${index}`]} label={t('product.upper')} />
            </div>
            <div className="col-3">
              <InputForm name={i?.[`lower_${index}`]} label={t('product.lower')} />
            </div>
            <div className="col-3">
              <InputForm name={i?.[`price_${index}`]} label={t('product.price')} />
            </div>
            <div className="col-auto d-flex align-items-end">
              <Button
                onBtnClick={() => {
                  remove(index);
                }}
                title="-"
                btnClass="icon_btn"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
