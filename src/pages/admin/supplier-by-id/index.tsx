import { Divider, Spin, Typography } from 'antd';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  African_American,
  Asia_Pacific_American,
  Disabled_Veteran,
  Hispanic_American,
  LGBTQ,
  MessageCenter,
  Native_American,
  Unknown_Minority,
  UploadImage,
  Women_Owned,
} from 'src/assets/svg';
import HeaderBackBtn from 'src/components/header-back-btn';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { PAGINATION } from 'src/constants/constants';
import { genderTypes } from 'src/constants/roles';
import { conversationsLoading } from 'src/store/selectors/features/conversations';
import {
  getUserData,
  getUserLoading,
} from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import styles from './supplier-by-id.module.scss';

const { Text } = Typography;

export const SupplierById: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const userData: any = useSelector(getUserData);
  const loggedUser = useSelector(getLoginData);
  const navigateLoading = useSelector(conversationsLoading);
  const isLoading = useSelector(getUserLoading);
  const navigate = useNavigate();
  const pathname = location.pathname;

  useEffect(() => {
    dispatch(
      RequestAppAction.fetchGetUser({
        id: location.state?.id,
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  }, []);

  const imageType = (key: string) => {
    let jsx = <></>;

    switch (key) {
      case genderTypes.AFRICAN:
        jsx = <African_American />;
        break;
      case genderTypes.NATIVE:
        jsx = <Native_American />;
        break;
      case genderTypes.HISPANIC:
        jsx = <Hispanic_American />;
        break;
      case genderTypes.ASIAN:
        jsx = <Asia_Pacific_American />;
        break;
      case genderTypes.UNKNOWN:
        jsx = <Unknown_Minority />;
        break;
      case genderTypes.WOMEN:
        jsx = <Women_Owned />;
        break;
      case genderTypes.LGBTQ:
        jsx = <LGBTQ />;
        break;
      case genderTypes.VETERAN:
        jsx = <Disabled_Veteran />;
        break;

      default:
        jsx = <></>;
        break;
    }
    return jsx;
  };

  const openConversation = () => {
    const modifiedPathname = pathname.replace('/supplier/', '');
    dispatch(
      RequestAppAction.postConversation({
        ids: [modifiedPathname],
        userId: loggedUser?.id,
        cbSuccess: (res: {
          data: {
            id: string;
            user: Array<{ id: string }>;
          };
        }) => {
          dispatch(
            setConversationId({
              conversationId: res?.data,
            })
          );

          dispatch(
            RequestAppAction.fetchConversation({
              id: userData?.id,
              query: PAGINATION,
              cbSuccess: () => {
                setTimeout(() => {
                  navigate(ROUTES.MESSAGECENTER);
                }, 200);
              },
              cbFailure: (e: string) => {
                DisplayNotification({
                  message: e,
                  type: 'error',
                });
              },
            })
          );
        },
        cbFailure: (e: string) => {
          DisplayNotification({
            message: e,
            type: 'error',
          });
        },
      })
    );
  };

  return (
    <Spin spinning={isLoading || navigateLoading}>
      <>
        <HeaderBackBtn
          id={location.state?.id}
          status={location.state?.status}
          title={userData?.name}
        />
        <div
          style={{
            height: window.innerHeight - 250,
          }}
          className={`mt-2 bg-light p-2 rounded-1  overflow-auto  ${styles.box_styles}`}
        >
          <div className="d-flex justify-content-center">
            <div className="w-75 d-flex justify-content-center">
              <div className="w-75 mt-4 p-3  d-flex border border-1">
                <div className="px-3 w-100">
                  <Text className={styles.box_heading}>
                    {t('innerBuyerScreen.userDetails')}
                  </Text>
                  <div className="row d-flex ">
                    <div className="col-3">
                      <div className="flex-column d-flex">
                        <Text className={styles.title}>
                          {t('innerBuyerScreen.name')}
                        </Text>
                        <Text className={styles.title}>
                          {t('innerBuyerScreen.jobTitile')}
                        </Text>
                        <Text className={styles.title}>
                          {t('innerBuyerScreen.phone')}
                        </Text>
                        <Text className={styles.title}>
                          {t('innerBuyerScreen.mobile')}
                        </Text>
                        <Text className={styles.title}>
                          {t('innerBuyerScreen.email')}
                        </Text>
                      </div>
                    </div>
                    <div className="col-9">
                      <div className="flex-column  d-flex">
                        <div className="d-flex">
                          <Text
                            onClick={openConversation}
                            className={`${styles.title_text} cursor_pointer`}
                          >
                            {userData?.name}
                          </Text>
                          <div
                            className="cursor_pointer"
                            onClick={openConversation}
                            style={{ marginLeft: '0.8rem' }}
                          >
                            <MessageCenter />
                          </div>
                        </div>
                        <Divider className={styles.field_divider} />
                        <Text className={styles.title_text}>
                          {userData?.type ? userData?.type : '-'}
                        </Text>
                        <Divider className={styles.field_divider} />
                        <Text className={styles.title_text}>
                          {userData?.organization?.contactMobile || '-'}
                        </Text>
                        <Divider className={styles.field_divider} />
                        <Text className={styles.title_text}>
                          {userData?.organization?.contactPhone || '-'}
                        </Text>
                        <Divider className={styles.field_divider} />
                        <Text className={styles.title_text}>
                          {userData?.email ? userData?.email : '-'}
                        </Text>
                        <Divider className={styles.field_divider} />
                      </div>
                    </div>
                  </div>
                  <Divider className={styles.main_field_divider} />
                  <div className="w-100">
                    <Text className={styles.box_heading}>
                      {t('innerBuyerScreen.companyDetails')}
                    </Text>
                    <div className="row d-flex ">
                      <div className="col-3">
                        <div className="flex-column d-flex">
                          <Text className={styles.title}>
                            {t('innerBuyerScreen.name')}
                          </Text>
                          <Text className={styles.title}>
                            {t('innerBuyerScreen.address')}
                          </Text>
                          <Text className={styles.title}>
                            {t('innerBuyerScreen.DOE')}
                          </Text>
                          {userData?.organization?.serviceCategory && (
                            <Text className={styles.title}>
                              {t('innerBuyerScreen.service')}
                            </Text>
                          )}
                          {userData?.organization?.sdi && (
                            <Text className={styles.title}>
                              {t('innerBuyerScreen.sdi')}
                            </Text>
                          )}
                        </div>
                      </div>
                      <div className="col-9">
                        <div className="flex-column d-flex">
                          <Text className={styles.title_text}>
                            {userData?.organization?.name || '-'}
                          </Text>
                          <Divider className={styles.field_divider} />
                          <Text className={styles.title_text}>
                            {userData?.organization?.address || '-'}
                          </Text>
                          <Divider className={styles.field_divider} />
                          <Text className={styles.title_text}>
                            {userData?.organization?.establishedDate
                              ?.toString()
                              ?.split('T')[0] || '-'}
                          </Text>
                          <Divider className={styles.field_divider} />
                          {userData?.organization?.serviceCategory &&
                            userData?.organization?.serviceCategory?.length >
                            0 && (
                              <>
                                <div className="row py-3">
                                  <div className="col-auto">
                                    {userData?.organization?.serviceCategory?.map(
                                      (i: string, index: number) => (
                                        <Text className={styles.title_text}>
                                          {i +
                                            `${userData?.organization
                                              ?.serviceCategory?.length -
                                              1 !==
                                              index
                                              ? ', '
                                              : ''
                                            }`}
                                        </Text>
                                      )
                                    )}
                                  </div>
                                </div>
                                <Divider className={styles.field_divider} />
                              </>
                            )}
                          <Divider className={styles.field_divider} />
                          {userData?.organization?.sdi &&
                            userData?.organization?.sdi?.length > 0 && (
                              <>
                                <div className="row py-3">
                                  {userData?.organization?.sdi?.map(
                                    (i: string) => (
                                      <div className="col-auto">
                                        <Text className={styles.title_text}>
                                          {imageType(i)}
                                        </Text>
                                      </div>
                                    )
                                  )}
                                </div>
                                <Divider className={styles.field_divider} />
                              </>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {userData?.attachments && (
                    <>
                      <Divider className={styles.main_field_divider} />
                      <div className="w-100 h-75">
                        <Text className={styles.box_heading}>
                          {t('innerBuyerScreen.attachments')}
                        </Text>
                        <div className="row d-flex ">
                          <div className="col-3">
                            <div className="flex-column d-flex mb-1">
                              <Text className={styles.title}>
                                {t('innerBuyerScreen.attachment')}
                              </Text>
                            </div>
                          </div>
                          <div className="col-9">
                            <div className="cursor_pointer">
                              <div className="flex-column pb-3  d-flex">
                                <div className="row">
                                  <div className="col-auto position-relative">
                                    <UploadImage />
                                    <Text className={styles.pdf_text}>
                                      {' '}
                                      {t('innerBuyerScreen.pdf')}
                                    </Text>
                                  </div>
                                  <div className="col-auto mt-2">
                                    <div className="d-flex flex-column">
                                      <Text className={styles.attachment_title}>
                                        {userData?.attachmentTitle}
                                      </Text>
                                      <Text
                                        className={styles.attachment_size_text}
                                      >
                                        {userData?.size}
                                      </Text>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </Spin>
  );
};
