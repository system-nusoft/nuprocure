import { Typography } from 'antd';
import { Alert } from 'src/assets/svg';
import styles from './card-styles.module.scss';
const { Text } = Typography;

interface notificationProps {
  title: string;
  text: string;
  time: string;
}

const CardNotification = ({ title, text, time }: notificationProps) => {
  return (
    <div className={styles.notification_div}>
      <div className="flex-row p-2 rounded-3 d-flex">
        <div className="d-flex py-1">
          <Alert />
        </div>
        <div className="d-flex ps-3 flex-column">
          <Text className={styles.notification_inner_heading}>{title}</Text>
          <Text className={styles.notification_inner_text}>{text}</Text>
          <Text className={styles.notification_time}>{time}</Text>
        </div>
      </div>
    </div>
  );
};

export default CardNotification;
