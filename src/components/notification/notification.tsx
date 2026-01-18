import { notification } from 'antd';
import Colors from 'src/themes/colors';

interface notificationProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export const DisplayNotification = ({ type, message }: notificationProps) => {
  return notification.open({
    message: message,
    type: type,
    style: {
      paddingTop: '1.2rem',
      paddingBottom: '0.5rem',
      fontFamily: 'Poppins',
      fontSize: '0.87rem',
      color: Colors.darkCharcoal,
    },
    duration: 3,
    role: 'status',
    description: null,
    className:
      type === 'success'
        ? 'bg-lightSuccess rounded-1'
        : type === 'error'
          ? 'bg-lightRed rounded-1'
          : 'bg-light rounded-1',
  });
};
