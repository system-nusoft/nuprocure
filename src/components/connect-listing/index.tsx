import { EyeFilled } from '@ant-design/icons';
import { Form, Input, Spin, Tooltip, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import Table, { ColumnsType } from 'antd/es/table';
import { MenuProps } from 'rc-menu';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { BroadcastMsg, Search } from 'src/assets/svg';
import { SimpleTable } from 'src/components/simple-table';
import TableButtons from 'src/components/table-button';
import { createSdiQueryParam, PAGINATION } from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { genderTypes, ROLES } from 'src/constants/roles';
import { STATUS } from 'src/constants/status-types';
import { DataType } from 'src/constants/types';
import { options } from 'src/services/helper-functions';
import {
  getBuyerListData,
  getBuyerLoading,
} from 'src/store/selectors/features/buyerList';
import { getLoginData } from 'src/store/selectors/features/login';
import {
  getSendInviteLoading,
  searchUserData,
  searchUserLoading,
} from 'src/store/selectors/features/searchUser';
import {
  getSupplierListData,
  getSupplierLoading,
} from 'src/store/selectors/features/supplierList';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import { clearSearchUser } from 'src/store/slices/features/searchUser';
import NoDataImg from '../../assets/images/no-data.png';
import AdvanceSearch from '../advance-connect-search';
import { PhBadge } from '../badge';
import BroadcastModal from '../broadcast-modal';
import Button from '../button';
import { InputForm } from '../input-form';
import { PhModal } from '../modal';
import { DisplayNotification } from '../notification/notification';
import { ROUTES } from '../side-bar/types';
import { StatusTag } from '../status-tag';
import styles from './styles.module.scss';

const { Text } = Typography;

interface Props {
  btnType?: string;
}

export interface modalRef {
  openModal: (string: string) => void;
  closeModal: () => void;
}

type MenuItem = Required<MenuProps>['items'][number];

export const ConnectListing = ({ }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const buyerData: any = useSelector(getBuyerListData);
  const searchLoading = useSelector(searchUserLoading);
  const user = useSelector(getLoginData);
  const location = useLocation();
  const supplierData: any = useSelector(getSupplierListData);
  const buyerLoading = useSelector(getBuyerLoading);
  const supplierLoading = useSelector(getSupplierLoading);
  const sendInviteLoading = useSelector(getSendInviteLoading);
  const searchUser: any = useSelector(searchUserData);
  const [data, setData] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSearchVisible, setSearchVisible] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const modalRef = useRef<modalRef | null>();
  const broadcastRef = useRef<modalRef | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedSdi, setSelectedSdi] = useState<any>([]);
  const locationTableModalRef = useRef<modalRef | null>(null);
  const [tableLocationsData, setTableLocationData] = useState([]);
  const [form] = useForm();

  const validateSdi = (sdi: string[]) => {
    const genderTypeValues = Object.values(genderTypes);
    const containsAllGenderTypes = genderTypeValues.every((type) =>
      sdi.includes(type)
    );
    if (sdi?.length === 0) {
      return null;
    }
    if (containsAllGenderTypes) {
      return null;
    }
    return createSdiQueryParam(sdi);
  };

  useLayoutEffect(() => {
    const params = {
      page: PAGINATION.page,
    };
    setSearchInput('');
    setCurrentPage(1);
    switch (location.pathname) {
      case ROUTES.CONNECTBUYERS:
        dispatch(
          RequestAppAction.fetchBuyerData({
            data: params,
            cbSuccess: () => {
              setListLoading(false);
            },
          })
        );
        break;
      default:
        break;
    }
  }, [location.pathname]);

  const selectAllGenderValues = () => {
    const genderValues: string[] = Object.values(genderTypes);
    setSelectedSdi(genderValues);
  };

  useEffect(() => {
    switch (location.pathname) {
      case ROUTES.CONNECTBUYERS:
        setData(buyerData ? buyerData : []);
        selectAllGenderValues();
        break;
      case ROUTES.CONNECTSUPPLIERS:
        setData(supplierData ? supplierData : []);
        break;

      default:
        break;
    }
  }, [buyerData, supplierData, location.pathname]);

  useEffect(() => {
    setIsLoading(searchLoading);
  }, [searchLoading]);

  const handleInputChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const toggleSearchVisibility = () => {
    setSearchVisible(!isSearchVisible);
  };

  const tableButtons = [
    {
      title: t('connect.all'),
    },
  ];

  const [currentTab, setCurrentTab] = useState(tableButtons[0]?.title);

  const openModal = () => {
    form.resetFields();
    modalRef.current?.openModal(t('fields.inviteEmail'));
  };

  const closeModal = () => {
    modalRef.current?.closeModal();
  };

  const onFinish = (e: { email: string }) => {
    dispatch(
      RequestAppAction.sendInvite({
        id: user?.id,
        data: { recipient: e?.email, sentAt: Date() },
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('message.success'),
          });
          setTimeout(() => {
            closeModal();
          }, 400);
        },
        cbFailure: () => {
          DisplayNotification({
            type: 'error',
            message: t('message.error'),
          });
        },
      })
    );
  };

  useEffect(() => {
    if (ROUTES.CONNECTBUYERS === location.pathname) {
      const obj: {
        search?: string;
        status: STATUS;
        page: number;
        limit: number;
      } = {
        status: STATUS.ACTIVE,
        page: currentPage,
        limit: limit,
      };

      if (searchInput?.length > 0) {
        obj['search'] = searchInput;
      }

      const debounce = setTimeout(() => {
        dispatch(
          RequestAppAction.fetchBuyerData({
            data: obj,
            cbSuccess: () => {
              setListLoading(false);
            },
            cbFailure: (message: string) => {
              DisplayNotification({
                type: 'error',
                message: message,
              });
            },
          })
        );
      }, 1000);

      return () => {
        clearTimeout(debounce);
      };
    }
  }, [searchInput]);

  useEffect(() => {
    if (ROUTES.CONNECTBUYERS === location.pathname) {
      const params: {
        limit: number;
        page: number;
        search?: string;
      } = {
        limit: limit,
        page: currentPage,
      };

      if (searchInput?.length > 0) {
        params['search'] = searchInput;
      }
      if (ROUTES.CONNECTBUYERS === location.pathname) {
        dispatch(
          RequestAppAction.fetchBuyerData({
            data: params,
            cbSuccess: () => {
              setListLoading(false);
            },
          })
        );
      }
    }
  }, [currentPage]);

  const onClickRow = (record: any) => {
    if (ROUTES.CONNECTBUYERS === location.pathname) {
      const path = generatePath(ROUTES.BUYERBYID.replace(':id', record.id));

      navigate(path, {
        state: {
          id: record.id,
          status: record.status,
          type: t('connect.buyers'),
        },
      });
    } else {
      const path = generatePath(ROUTES.SUPPLIERBYID.replace(':id', record.id));
      navigate(path, {
        state: {
          id: record.id,
          status: record.status,
          type: t('connect.suppliers'),
        },
      });
    }
  };

  const columns: ColumnsType<DataType> = [
    {
      title: t('tableColumns.name'),
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => (
        <span>
          <Text className={styles.truncate}>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('adminAccount.location'),
      dataIndex: 'location',
      key: 'location',
      render: (text) => (
        <span
          onClick={(e) => {
            e.stopPropagation();
            setTableLocationData(text?.countries);
            setTimeout(() => {
              locationTableModalRef?.current?.openModal(t('heading.locations'));
            }, 100);
          }}
          className="ms-0"
        >
          <Text className={styles.truncate}>
            {text?.countries?.length > 0
              ? text?.countries?.map(
                (i: {
                  country: string;
                  states: [{ state: string; cities: string[] }];
                }) => (
                  <Text>
                    {i?.country}, {i.states[0]?.state},{' '}
                    {i.states[0]?.cities[0]}
                  </Text>
                )
              )
              : '-'}
          </Text>{' '}
          {text?.countries?.length > 0 && <EyeFilled />}
        </span>
      ),
    },
    {
      title: t('tableColumns.serviceCategory'),
      dataIndex: 'organization',
      key: 'organization',
      render: (text) => {
        const types = text?.serviceCategory?.slice(1);

        return (
          <>
            {text ? (
              <span className="d-flex align-items-center rounded-1 justify-content-start">
                {text?.serviceCategory?.length > 0 ? (
                  <>
                    {text?.serviceCategory?.length === 1 ? (
                      text?.serviceCategory?.map((i: any) => (
                        <PhBadge type={i} style={'serviceCategory'} />
                      ))
                    ) : (
                      <div className="d-flex">
                        <PhBadge
                          type={text?.serviceCategory[0]}
                          style={'serviceCategory'}
                        />

                        <Tooltip
                          title={types?.map(
                            (i: string, index: number) =>
                              ` ${i}${types?.length - 1 !== index ? ',' : ''}`
                          )}
                        >
                          <div
                            className="d-flex align-items-center justify-content-center"
                            style={{
                              marginLeft: '0.4rem',
                            }}
                          >
                            +{text?.serviceCategory?.length - 1}...
                          </div>
                        </Tooltip>
                      </div>
                    )}
                  </>
                ) : (
                  '-'
                )}
              </span>
            ) : (
              '-'
            )}
          </>
        );
      },
    },
    {
      title: t('tableColumns.facilityName'),
      dataIndex: 'organization',
      key: 'organization',
      render: (text) => (
        <span>
          <Text className={styles.truncate}>{text ? text?.name : '-'}</Text>
        </span>
      ),
    },

    {
      title: t('tableColumns.memberSince'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: any) => {
        const newDate = new Date(date);
        return (
          <span>
            <Text>{newDate?.toLocaleDateString('en-US', options)}</Text>
          </span>
        );
      },
    },
  ];

  if (ROUTES.CONNECTSUPPLIERS === location.pathname) {
    columns.splice(-1, 0, {
      title: t('tableColumns.diversity'),
      dataIndex: 'organization',
      key: 'organization',
      className: `${styles.min_width}`,
      render: (text: any) => {
        const types = text?.sdi?.slice(1);
        return (
          <span className="d-flex align-items-center justify-content-start">
            {text?.sdi?.length > 0 ? (
              <>
                {text?.sdi?.length === 1 ? (
                  text?.sdi?.map((i: any) => (
                    <PhBadge type={i} style={i?.replace(/ /g, '_')} />
                  ))
                ) : (
                  <div className="d-flex">
                    <PhBadge
                      type={text?.sdi[0]}
                      style={text?.sdi[0]?.replace(/ /g, '_')}
                    />
                    <Tooltip
                      title={types?.map(
                        (i: string, index: number) =>
                          ` ${i}${types?.length - 1 !== index ? ',' : ''}`
                      )}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          marginLeft: '0.4rem',
                        }}
                      >
                        +{text?.sdi?.length - 1}...
                      </div>
                    </Tooltip>
                  </div>
                )}
              </>
            ) : (
              '-'
            )}
          </span>
        );
      },
    });
  }

  if (user?.type === ROLES.SUPER_ADMIN) {
    columns.push({
      title: t('tableColumns.status'),
      dataIndex: 'status',
      key: 'status',
      render: (tags: string[]) => <span>{StatusTag(tags)}</span>,
    });
  }

  useEffect(() => {
    selectAllGenderValues();

    return () => {
      dispatch(clearSearchUser());
    };
  }, []);

  const flattenLocationData = (locationData: any) => {
    const result: any[] = [];

    let index = 0;

    locationData?.forEach((country: any, i: number) => {
      country?.states?.forEach((state: any) => {
        state?.cities?.forEach((city: any) => {
          const flattenedObject: any = {};
          flattenedObject[`id`] = i + 1;
          flattenedObject[`country`] = country?.country;
          flattenedObject[`state`] = state?.state;
          flattenedObject[`city`] = city;
          result.push(flattenedObject);
          index++;
        });
      });
    });

    return result;
  };

  const locationColumns: ColumnsType<DataType> = [
    {
      title: t('tableColumns.country'),
      dataIndex: 'country',
      key: 'country',
      render: (text: string) => (
        <span>
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.state'),
      dataIndex: 'state',
      key: 'state',
      render: (text: string) => (
        <span>
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.city'),
      dataIndex: 'city',
      key: 'city',
      render: (text: string) => (
        <span>
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
  ];

  return (
    <div className="mt-4 h-100">
      <PhModal
        onClose={() => {
          setTableLocationData([]);
        }}
        ref={locationTableModalRef}
      >
        <Table
          columns={locationColumns}
          pagination={false}
          dataSource={flattenLocationData(tableLocationsData) ?? []}
        />
      </PhModal>
      <div
        style={{
          height: window.innerHeight - 190,
        }}
        className="bg-light overflow-y-auto pb-2 rounded-2 "
      >
        <div className="p-3 d-flex justify-content-between">
          <div className="d-flex">
            <TableButtons
              currentTab={currentTab}
              data={tableButtons}
              onPress={setCurrentTab}
            />
          </div>
          <div className="d-flex align-items-center">
            {user?.type === ROLES.BUYER ? (
              <div>
                <Button
                  onBtnClick={() =>
                    broadcastRef.current?.openModal(
                      ROUTES.CONNECTSUPPLIERS === location.pathname
                        ? t('buttons.requestBid')
                        : t('buttons.broadcast')
                    )
                  }
                  disabled={selectedRowKeys?.length < 1 ? true : false}
                  btnClass="white_btn"
                  icon={<BroadcastMsg />}
                  title={
                    ROUTES.CONNECTSUPPLIERS === location.pathname
                      ? t('buttons.requestBid')
                      : t('buttons.broadcast')
                  }
                />
              </div>
            ) : (
              <></>
            )}
            <BroadcastModal
              ref={broadcastRef}
              onClose={() => {
                broadcastRef.current?.closeModal();
              }}
              onFinish={(res) => {
                dispatch(
                  RequestAppAction.fetchBroadcast({
                    id: user.id,
                    content: res?.message,
                    participants: selectedRowKeys,
                    cbFailure: (e) => {
                      DisplayNotification({ type: 'error', message: e });
                    },
                    cbSuccess: () => {
                      DisplayNotification({
                        type: 'success',
                        message: t('notification.success'),
                      });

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
                            broadcastRef.current?.closeModal();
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
                    },
                  })
                );
              }}
            />

            {ROUTES.CONNECTBUYERS !== location.pathname && (
              <div className="position-relative ms-3">
                <AdvanceSearch
                  value={searchInput}
                  currentPage={currentPage}
                  onChange={handleInputChange}
                  selectedSdi={selectedSdi}
                  setListLoading={setListLoading}
                  setSelectedSdi={setSelectedSdi}
                  validateSdi={validateSdi}
                />
              </div>
            )}
            {isSearchVisible && (
              <div className={'ms-3'}>
                <Input
                  placeholder={t('fields.search')}
                  value={searchInput}
                  onChange={handleInputChange}
                />
              </div>
            )}
            <div
              className="bg-background rounded-2 cursor_pointer ms-3 p-2"
              onClick={toggleSearchVisibility}
            >
              <Search />
            </div>
          </div>
        </div>

        <div style={{ marginTop: '-0.4rem' }} className="p-0 px-3">
          {searchInput?.length > 0 && searchUser?.length < 1 && !isLoading ? (
            <div className={styles.no_data}>
              <div className="d-flex align-items-center justify-content-center">
                <img src={NoDataImg} />
              </div>
              <div className="mt-3 d-flex align-items-center justify-content-center">
                <Text className={styles.heading}>{t('connect.noData')}</Text>
              </div>
              <div className="mt-2 d-flex align-items-center justify-content-center">
                <Text className={styles.description}>
                  {t('connect.noDataDesc')}
                </Text>
              </div>
              <div className="mt-3">
                <Button
                  title={t('connect.emailUser')}
                  btnClass="full_btn"
                  onBtnClick={openModal}
                />
              </div>

              <PhModal ref={modalRef}>
                <Spin
                  className={`${styles.spin} h-100`}
                  spinning={sendInviteLoading}
                >
                  <Form onFinish={onFinish} name="sendInvite" form={form}>
                    <div>
                      <InputForm
                        name="email"
                        customLabel={
                          <div
                            style={{
                              marginBottom: '-0.625rem',
                            }}
                          >
                            <Text className={styles.form_title}>
                              {t('fields.userEmail')}
                            </Text>
                          </div>
                        }
                        colon={false}
                        rules={[
                          { required: true, message: t('fields.emailError') },
                          { type: 'email', message: t('fields.validEmail') },
                        ]}
                        placeholder={t('fields.email')}
                      />
                    </div>
                    <div className="col-auto mt-4 d-flex justify-content-end">
                      <Button
                        buttonType="submit"
                        title={t('buttons.sendInvite')}
                      />
                    </div>
                  </Form>
                </Spin>
              </PhModal>
            </div>
          ) : (
            <Spin spinning={listLoading}>
              <SimpleTable
                checkBox={user?.type !== ROLES.BUYER ? 'false' : undefined}
                columns={columns}
                onClickRow={(record: { id: string }) => onClickRow(record)}
                deleteRow={() => { }}
                setSelectedRow={setSelectedRowKeys}
                inputLength={searchInput.length > 0}
                data={data?.items ?? []}
                totalPages={data?.meta?.totalItems}
                currentPage={currentPage}
                loading={isLoading || buyerLoading || supplierLoading}
                onChangePage={(e: number) => {
                  setCurrentPage(e);
                }}
                key={'1'}
                sdi={validateSdi(selectedSdi)}
                userType={ROLES.BUYER}
              />
            </Spin>
          )}
        </div>
      </div>
    </div>
  );
};
