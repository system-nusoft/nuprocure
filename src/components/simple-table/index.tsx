import {
  Button as Btn,
  Form,
  Input,
  Skeleton,
  Space,
  Spin,
  Table,
  Tooltip,
  Typography,
} from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Edit, MessageCenter, Search, Trash } from 'src/assets/svg';
import { PAGINATION } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { STATUS } from 'src/constants/status-types';
import { getLoginData } from 'src/store/selectors/features/login';
import {
  getSendInviteLoading,
  searchUserData,
  searchUserLoading,
} from 'src/store/selectors/features/searchUser';
import RequestAppAction from 'src/store/slices/appActions';
import { setConversationId } from 'src/store/slices/features/conversation';
import { clearSearchUser } from 'src/store/slices/features/searchUser';
import Colors from 'src/themes/colors';
import NoDataImg from '../../assets/images/no-data.png';
import Button from '../button';
import { InputForm } from '../input-form';
import { PhModal } from '../modal';
import { DisplayNotification } from '../notification/notification';
import { ROUTES } from '../side-bar/types';
import TableButtons from '../table-button';
import styles from './table-styles.module.scss';

interface tableButtons {
  title: string;
  onPress: () => void;
}
interface tableProps {
  columns: Array<any>;
  tableButtons?: Array<tableButtons>;
  data: any;
  onClickRow?: any;
  deleteRow?: any;
  onEditRow?: (id: { id: string }) => void;
  totalPages: number;
  currentPage?: number;
  onChangePage?: any;
  loading: boolean;
  userType?: string;
  checkBox?: 'false' | 'true';
  actions?: 'null' | 'true';
  inputLength?: boolean;
  setSelectedRow?: any;
  sdi?: string[];
  disableEdit?: boolean;
  disableDelete?: boolean;
}

const { Text } = Typography;

interface modalRef {
  openModal: (string: string) => void;
  closeModal: () => void;
}

export const SimpleTable = ({
  columns,
  tableButtons = [],
  data,
  onClickRow,
  deleteRow,
  totalPages,
  onChangePage,
  currentPage,
  loading,
  userType,
  checkBox,
  actions,
  inputLength,
  onEditRow,
  setSelectedRow,
  disableEdit,
  disableDelete,
}: tableProps) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { t } = useTranslation();
  const [currentTab, setCurrentTab] = useState(t('product.all'));
  useEffect(() => {
    if (setSelectedRow) setSelectedRow(selectedRowKeys || []);
  }, [selectedRowKeys]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const navigate = useNavigate();
  const searchUser: any = useSelector(searchUserData);
  const searchLoading = useSelector(searchUserLoading);
  const sendInviteLoading = useSelector(getSendInviteLoading);
  const dispatch = useDispatch();
  const [isSearchVisible, setSearchVisible] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const modalRef = useRef<modalRef | null>();
  const [form] = useForm();
  const user = useSelector(getLoginData);
  const location = useLocation();

  useEffect(() => {
    if (location?.state === 'pending') {
      tableButtons.map((i) => {
        if (i.title === 'Pending') {
          setCurrentTab(i.title);
          i.onPress();
        }
      });
    }
  }, [location.state]);
  useEffect(() => {
    if (setSelectedRow) {
      setSelectedRow([]);
    }
    setSelectedRowKeys([]);
  }, [location.pathname]);

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const updateColumns = columns.map((column: any) => {
    if (column.dataIndex === 'no') {
      return {
        ...column,
        render: (_: any, __: any, index: number) => {
          return (
            <span>
              <Text>{index + 1}</Text>
            </span>
          );
        },
      };
    }

    return column;
  });

  useEffect(() => {
    const obj = {
      search: searchInput,
      type: userType,
      page: currentPage,
      limit: 10,
    };
    const debounceTimeout = setTimeout(() => {
      if (searchInput.trim() !== '') {
        dispatch(
          RequestAppAction.searchUser({
            data: obj,
            cbFailure: (message: string) => {
              DisplayNotification({
                type: 'error',
                message: message,
              });
            },
          })
        );
      }
      if (searchInput.length === 0) {
        dispatch(clearSearchUser());
      }
    }, 1000);
    return () => {
      clearTimeout(debounceTimeout);
    };
  }, [searchInput]);

  const handleInputChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const toggleSearchVisibility = () => {
    setSearchVisible(!isSearchVisible);
  };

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
        data: { recipient: e?.email, sentAt: new Date() },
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

  const disableBtn = (status: any[]) => {
    if (
      location.pathname === ROUTES.PROPOSAL &&
      status?.some((i) => i.status !== STATUS.ACTIVE)
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className="h-100 w-100">
      {tableButtons?.length > 0 && (
        <div className="row  d-flex justify-content-between">
          <div className="col-auto  justify-content-around d-flex">
            <TableButtons
              data={tableButtons}
              currentTab={currentTab}
              onPress={setCurrentTab}
            />
          </div>
          <div className="col-auto">
            <div className={'cursor_pointer'}>
              <div className="d-flex align-items-center">
                {isSearchVisible && (
                  <div className="me-4 mb-3">
                    <Input
                      placeholder={t('fields.search')}
                      value={searchInput}
                      onChange={handleInputChange}
                    />
                  </div>
                )}
                <div
                  className="bg-background rounded-2 cursor_pointer me-2 p-2 mb-3"
                  onClick={toggleSearchVisibility}
                >
                  <Search />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {(searchInput?.length > 0 || inputLength) &&
        searchUser?.items?.length < 1 &&
        !searchLoading ? (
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
          <div className="mt-3 mb-4">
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
                  <Button buttonType="submit" title={t('buttons.sendInvite')} />
                </div>
              </Form>
            </Spin>
          </PhModal>
        </div>
      ) : (
        <Form className="h-80 overflow-y-auto overflow-x-hidden">
          <Table
            rowKey={(row) => row.id}
            rowSelection={checkBox !== 'false' ? rowSelection : undefined}
            size="small"
            onRow={(record) => {
              return {
                onClick: () => {
                  if (onClickRow)
                    !loading && !searchLoading && onClickRow(record);
                },
              };
            }}
            pagination={{
              className: 'pe-2',
              total:
                searchUser?.items?.length > 0
                  ? searchUser?.meta?.totalRecords
                  : totalPages,
              showSizeChanger: false,
              current: currentPage,
              onChange: (e) => {
                onChangePage(e);
              },
            }}
            className={`${styles.table_wrapper}`}
            rowClassName={styles.rowSelectedBg}
            columns={
              data && !loading && !searchLoading
                ? actions !== 'null'
                  ? [
                    ...updateColumns,

                    {
                      title: t('table.action'),
                      key: 'operation',
                      fixed: 'left',
                      width: 160,
                      className: styles.table_header_text,
                      render: (record, index) => (
                        <Space key={`${index}`} size="middle" align="center">
                          {window.location.pathname !==
                            ROUTES.CONNECTBUYERS &&
                            window.location.pathname !==
                            ROUTES.CONNECTSUPPLIERS ? (
                            <>
                              {!(
                                user?.type === ROLES.BUYER &&
                                window.location.pathname === ROUTES.PROPOSAL
                              ) && (
                                  <>
                                    {(window.location.pathname ===
                                      ROUTES.BUYER ||
                                      window.location.pathname ===
                                      ROUTES.SUPPLIER) &&
                                      user?.type === ROLES.SUPER_ADMIN ? (
                                      <></>
                                    ) : (
                                      <Tooltip
                                        title={
                                          disableEdit
                                            ? t('notification.notAuthorized', {
                                              type: t('notification.edit'),
                                            })
                                            : ''
                                        }
                                      >
                                        <Btn
                                          disabled={
                                            disableEdit ||
                                            disableBtn(
                                              record?.proposalOrganization
                                            )
                                          }
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            onEditRow && onEditRow(record);
                                          }}
                                          className={styles.table_button}
                                        >
                                          <div className="bg-disabledBorder rounded-1 p-1 border">
                                            <Edit
                                              fill={
                                                disableEdit ||
                                                  disableBtn(
                                                    record?.proposalOrganization
                                                  )
                                                  ? Colors.disabledGrey
                                                  : Colors.iconColor
                                              }
                                            />
                                          </div>
                                        </Btn>
                                      </Tooltip>
                                    )}
                                    <Tooltip
                                      title={
                                        disableDelete
                                          ? t('notification.notAuthorized', {
                                            type: t('notification.delete'),
                                          })
                                          : ''
                                      }
                                    >
                                      <Btn
                                        disabled={
                                          disableDelete ||
                                          disableBtn(record?.status)
                                        }
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          deleteRow(record.id);
                                        }}
                                        className={styles.table_button}
                                      >
                                        <div className="bg-background rounded-1 p-1 border">
                                          <Trash
                                            fill={
                                              disableEdit ||
                                                disableBtn(record?.status)
                                                ? Colors.disabledGrey
                                                : Colors.iconColor
                                            }
                                          />
                                        </div>
                                      </Btn>
                                    </Tooltip>
                                  </>
                                )}
                            </>
                          ) : (
                            <>
                              <Btn
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const ids = [];
                                  ids.push(record?.id);
                                  dispatch(
                                    RequestAppAction.postConversation({
                                      ids: ids,
                                      userId: user?.id,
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
                                            id: user?.id,
                                            query: PAGINATION,
                                            cbSuccess: () => {
                                              setTimeout(() => {
                                                navigate(
                                                  ROUTES.MESSAGECENTER
                                                );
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
                                }}
                                className={styles.table_button}
                              >
                                <div className="bg-background rounded-1 p-1 border">
                                  <MessageCenter />
                                </div>
                              </Btn>
                            </>
                          )}
                        </Space>
                      ),
                    },
                  ]
                  : columns
                : columns.map((column) => {
                  return {
                    ...column,
                    render: function renderPlaceholder() {
                      return (
                        <Skeleton
                          key={column.key}
                          title
                          active={true}
                          paragraph={false}
                          className={'py-1'}
                        />
                      );
                    },
                  };
                })
            }
            dataSource={searchUser?.items ? searchUser?.items : data}
          />
        </Form>
      )}
    </div>
  );
};
