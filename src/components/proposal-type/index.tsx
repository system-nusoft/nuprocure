import { Radio, RadioChangeEvent, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BulkPurchase, CostSaving, NewProduct } from 'src/assets/svg';
import { PRODUCTTYPE } from 'src/constants/status-types';
import Colors from 'src/themes/colors';
import styles from './styles.module.scss';

const { Text } = Typography;

interface setBulk {
  setBulk: any;
  setType: any;
  initialValue?: PRODUCTTYPE;
}

export const ProposalType = ({ setBulk, setType, initialValue }: setBulk) => {
  const [value, setValue] = useState(1);
  const { t } = useTranslation();

  useEffect(() => {
    if (initialValue) {
      switch (initialValue) {
        case PRODUCTTYPE.NEW:
          setValue(1);
          break;
        case PRODUCTTYPE.COST:
          setValue(2);
          break;
        case PRODUCTTYPE.BULK:
          setValue(3);
          break;
        default:
          break;
      }
    }
  }, [initialValue]);

  const onChange = (e: RadioChangeEvent) => {
    setValue(e.target.value);
  };

  const boxes = [
    {
      icon: (val: number) => (
        <NewProduct
          fill={value === val ? Colors.lightBlue : Colors.disabledBorder}
        />
      ),
      value: 1,
      title: t('proposal.newProduct'),
    },
    {
      icon: (val: number) => (
        <CostSaving
          fill={value === val ? Colors.lightBlue : Colors.disabledBorder}
        />
      ),
      value: 2,
      title: t('proposal.costSaving'),
    },
    {
      icon: (val: number) => (
        <BulkPurchase
          fill={value === val ? Colors.lightBlue : Colors.disabledBorder}
        />
      ),
      value: 3,
      title: t('proposal.bulkPurchase'),
    },
  ];

  useEffect(() => {
    if (value === 1) {
      setType(PRODUCTTYPE.NEW);
      setBulk(false);
    }
    if (value === 2) {
      setType(PRODUCTTYPE.COST);
      setBulk(false);
    }
    if (value === 3) {
      setBulk(true);
      setType(PRODUCTTYPE.BULK);
    }
  }, [value]);

  return (
    <div className="bg-background rounded-2 mx-4 px-3 py-3">
      <Text className={styles.heading}>{t('proposal.proposalTypes')}</Text>
      <div className="w-100 d-flex  me-2 px-1 mt-4">
        <Radio.Group
          onChange={onChange}
          value={value}
          className="row d-flex justify-content-around w-100 h-100"
        >
          {boxes.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setValue(item.value);
              }}
              className="col-3"
            >
              <div
                style={{ height: '8rem', width: '10rem' }}
                className={`cursor_pointer border ${value === item?.value
                  ? 'border-borderColor'
                  : 'border-disabled'
                  } rounded-3 d-flex align-items-center justify-content-center`}
              >
                {item.icon(item.value)}
              </div>
              <div className="mt-2">
                <Radio className="ant-radio-checked" value={item.value} />
                <Text
                  className={`cursor_pointer ${value === item.value
                    ? styles.selected_text_color
                    : styles.unselected_text_color
                    }`}
                >
                  {item.title}
                </Text>
              </div>
            </div>
          ))}
        </Radio.Group>
      </div>
    </div>
  );
};
