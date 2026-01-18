import styles from './table-button.module.scss';

import { Typography } from 'antd';

const { Text } = Typography;

interface tableButtons {
  title?: string;
  onPress?: (i: string) => void;
  currentTab: string;
  index?: number;
  notificationNumber?: number;
  notificationTab?: string;
  disable?: boolean;
  data?: { title: string; onPress?: () => void }[];
}

const TableButtons = ({
  currentTab,
  notificationNumber,
  notificationTab,
  onPress,
  data,
  disable,
}: tableButtons) => {
  return (
    <>
      {data &&
        data.map((i, index) => (
          <div key={index} className="d-flex">
            <div
              onClick={() => {
                if (!disable) {
                  if (onPress) {
                    onPress(i?.title);
                  }
                  if (i?.onPress) {
                    i?.onPress();
                  }
                }
              }}
              style={{ position: 'relative' }}
              className={!disable ? 'cursor_pointer' : 'cursor_none'}
            >
              {notificationNumber &&
                notificationTab === i?.title &&
                notificationNumber > 0 ? (
                <div
                  className={`d-flex align-items-center justify-content-center ${styles.notification_div}`}
                >
                  {notificationNumber}
                </div>
              ) : (
                <></>
              )}
              <div
                className={
                  currentTab === i?.title
                    ? `rounded-2 d-flex justify-content-center py-1 px-3 ${styles.selected_btn}`
                    : 'rounded-2 d-flex justify-content-center py-1 px-3'
                }
              >
                <Text
                  className={
                    currentTab === i?.title
                      ? styles.text
                      : styles.non_active_text
                  }
                >
                  {i?.title}
                </Text>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default TableButtons;
