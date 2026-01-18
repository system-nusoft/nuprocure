import { Typography } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserProfileTab } from 'src/components/user-profile-tab';
import styles from './account.module.scss';

const { Text } = Typography;

export const Account: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <>
        <div className="w-100 d-flex justify-content-center align-items-center mt-2">
          <div
            style={{ height: window.innerHeight - 190 }}
            className={`bg-light pt-5 pb-5 w-100 rounded-2 ${styles.box_view}`}
          >
            <div className="d-flex flex-column col-md-12 w-100 justify-content-center align-items-center ">
              <UserProfileTab />
            </div>
          </div>
        </div>
      </>
    </>
  );
};
