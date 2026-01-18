import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { Dollar, OrangeA } from 'src/assets/svg';
import styles from './card.module.scss';

const { Text } = Typography;

interface cardProps {
  count: string | number;
  heading: string;
  text: string;
  className: 'orange_card_div' | 'blue_card_div' | 'simple_card_div';
  onPress?: () => void;
  disabled: boolean;
  pendingCount?: number | string | undefined | null;
}

const ManageCard = ({
  count,
  heading,
  text,
  className,
  onPress,
  disabled,
  pendingCount,
}: cardProps) => {
  const { t } = useTranslation();
  return (
    <div
      onClick={onPress}
      className={`${styles[className]} ${
        disabled ? 'opacity-25' : 'opacity-100'
      }`}
    >
      <div className={styles.absolute_div}>
        {className === 'orange_card_div' ? (
          <OrangeA />
        ) : className === 'blue_card_div' ? (
          <Dollar />
        ) : null}
      </div>
      <Text className={styles.price}>{count}</Text>
      {pendingCount && (
        <div className="row">
          <div className="col-auto">
            <Text className={styles.heading}>{pendingCount}</Text>
            <Text className={styles.heading}>
              {' '}
              {t('dashboardAdmin.pending')}
            </Text>
          </div>
        </div>
      )}
      <Text className={styles.heading}>{heading}</Text>

      <Text className={styles.text}>{text}</Text>
    </div>
  );
};

export default ManageCard;
