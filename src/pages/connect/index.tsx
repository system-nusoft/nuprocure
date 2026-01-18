import { Spin, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { RightArrow } from 'src/assets/svg';
import { ConnectListing } from 'src/components/connect-listing';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { StatusTag } from 'src/components/status-tag';
import TableButtons from 'src/components/table-button';
import { PAGINATION } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { DataType } from 'src/constants/types';
import {
  conversationsData,
  conversationsLoading,
} from 'src/store/selectors/features/conversations';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import styles from './connectStyles.module.scss';

const { Text } = Typography;

export const columns: ColumnsType<DataType> = [
  {
    title: 'No.',
    dataIndex: 'id',
    key: 'id',
    render: (text: string) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'designation',
    dataIndex: 'designation',
    key: 'designation',
    render: (text) => (
      <span className="ms-4">
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'department',
    dataIndex: 'department',
    key: 'department',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'facility name',
    dataIndex: 'facility',
    key: 'facility',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'member since',
    dataIndex: 'memberSince',
    key: 'memberSince',
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'status',
    dataIndex: 'status',
    key: 'status',
    render: (tags: string[]) => <span>{StatusTag(tags)}</span>,
  },
];

export const ConnectTemp: React.FC = () => {
  const { t } = useTranslation();
  const userType = useSelector(getLoginData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(getLoginData);
  const isLoading = useSelector(conversationsLoading);
  const [currentMainTab, setCurrentMainTab] = useState(
    userType?.type === ROLES.BUYER
      ? t('connect.suppliers')
      : t('connect.buyers')
  );
  const location = useLocation();

  const tabButtons = [
    {
      title:
        userType?.type === ROLES.BUYER
          ? t('connect.suppliers')
          : t('connect.buyers'),
    },
    { title: t('connect.msgCenter') },
  ];

  if (userType?.type === ROLES.SUPER_ADMIN) {
    tabButtons?.splice(1, 0, { title: t('connect.suppliers') });
  }

  if (userType?.type === ROLES.BUYER) {
    tabButtons?.splice(1, 0, { title: t('connect.buyers') });
  }

  const conversation: any = useSelector(conversationsData);

  useEffect(() => {
    if (location.state?.type || location?.state) {
      setCurrentMainTab(location?.state?.type || location?.state);
    }
  }, [location.state]);

  return (
    <>
      <>
        <Spin spinning={isLoading}>
          <div className="flex-row justify-content-start align-items-center d-flex">
            <Text className={styles.heading}>{t('connect.heading')}</Text>
            <div style={{ margin: '0.35rem' }}>
              <RightArrow />
            </div>
            <div className="ms-4  d-flex">
              <TableButtons
                data={tabButtons}
                notificationNumber={conversation?.meta?.totalMessageCount}
                notificationTab={t('connect.msgCenter')}
                currentTab={currentMainTab}
                onPress={(i) => {
                  if (i === t('connect.msgCenter')) {
                    dispatch(
                      RequestAppAction.fetchConversation({
                        id: user?.id,
                        query: PAGINATION,
                        cbSuccess: (res: {
                          data: {
                            items: Array<{
                              id: string;
                              user: Array<{ id: string }>;
                            }>;
                          };
                        }) => {
                          dispatch(
                            setConversationId({
                              conversationId: res?.data?.items[0],
                            })
                          );
                          setTimeout(() => {
                            navigate(ROUTES.MESSAGECENTER);
                          }, 100);
                        },
                        cbFailure: (e: string) => {
                          DisplayNotification({
                            message: e,
                            type: 'error',
                          });
                        },
                      })
                    );
                  } else {
                    setCurrentMainTab(i);
                  }
                }}
              />
            </div>
          </div>
          <div>
            <ConnectListing
              btnType={currentMainTab}
              // selectedTab={currentMainTab?.toUpperCase()}
            />
          </div>
        </Spin>
      </>
    </>
  );
};
