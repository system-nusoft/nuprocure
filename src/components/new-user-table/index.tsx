import {
  Button,
  Form,
  Modal,
  Skeleton,
  Space,
  Table,
  Tooltip,
  Typography,
} from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, Trash } from 'src/assets/svg';
import { PAGINATION } from 'src/constants/constants';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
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
  totalPages: number;
  currentPage?: number;
  onChangePage?: any;
  loading?: boolean;
  modalChildren?: ReactNode;
  onEdit?: any;
  disableEdit?: boolean;
  disableDelete?: boolean;
}

const { Text } = Typography;

export const NewUserTable = ({
  columns,
  data,
  onClickRow,
  deleteRow,
  totalPages,
  onChangePage,
  currentPage,
  loading,
  disableEdit,
  disableDelete,
  onEdit,
}: tableProps) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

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
            <span key={index}>
              <Text>{index + 1}</Text>
            </span>
          );
        },
      };
    }
    return column;
  });

  const deleteRole = (id: string) => {
    Modal.confirm({
      type: 'warn',
      title: t('modal.confirmRoleDelete'),
      content: t('modal.action'),
      okButtonProps: {
        style: { background: Colors.primary, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk() {
        dispatch(
          RequestAppAction.fetchDeleteRole({
            id: id,
            cbSuccess: () => {
              dispatch(
                RequestAppAction.getManagedUserRole({
                  id: userData?.id,
                  meta: PAGINATION,
                })
              );
            },
          })
        );
      },
    });
  };

  return (
    <>
      <Form>
        <Table
          rowKey={(key) => key?.id}
          rowSelection={undefined}
          size="small"
          pagination={{
            className: 'pe-2',
            total: totalPages,
            current: currentPage,
            onChange: (e) => {
              onChangePage(e);
            },
          }}
          className={`${styles.table_wrapper}`}
          rowClassName={styles.rowSelectedBg}
          columns={
            data && !loading
              ? [
                ...updateColumns,
                {
                  title: t('table.action'),
                  key: 'operation',
                  fixed: 'right',
                  width: 200,

                  className: styles.table_header_text,
                  render: (record, index) => (
                    <Space
                      key={`${index}`}
                      size="middle"
                      className="py-2"
                      align="center"
                    >
                      {!record?.status ? (
                        <>
                          <Tooltip
                            title={
                              disableEdit
                                ? t('notification.notAuthorized', {
                                  type: t('notification.edit'),
                                })
                                : ''
                            }
                          >
                            <Button
                              disabled={disableEdit}
                              onClick={() => onEdit(record)}
                              style={{ borderColor: Colors.lightBorder }}
                              className="bg-background"
                            >
                              <Text>{t('table.permissions')}</Text>
                            </Button>
                          </Tooltip>
                          <Tooltip
                            title={
                              disableEdit
                                ? t('notification.notAuthorized', {
                                  type: t('notification.delete'),
                                })
                                : ''
                            }
                          >
                            <Button
                              disabled={disableDelete}
                              onClick={() => deleteRole(record?.id)}
                              style={{ borderColor: Colors.lightBorder }}
                              className="bg-background"
                            >
                              <Text>{t('table.deleteGroup')}</Text>
                            </Button>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip
                            title={
                              disableEdit
                                ? t('notification.notAuthorized', {
                                  type: t('notification.edit'),
                                })
                                : ''
                            }
                          >
                            <Button
                              onClick={() => onClickRow(record)}
                              disabled={disableEdit}
                              className={styles.table_button}
                            >
                              <div className="bg-background rounded-1 p-1 border">
                                <Edit fill={Colors.iconColor} />
                              </div>
                            </Button>
                          </Tooltip>
                          <Tooltip
                            title={
                              disableEdit
                                ? t('notification.notAuthorized', {
                                  type: t('notification.delete'),
                                })
                                : ''
                            }
                          >
                            <Button
                              disabled={disableDelete}
                              onClick={() => {
                                deleteRow(record.id);
                              }}
                              className={styles.table_button}
                            >
                              <div className="bg-background rounded-1 p-1 border">
                                <Trash fill={Colors.iconColor} />
                              </div>
                            </Button>
                          </Tooltip>
                        </>
                      )}
                    </Space>
                  ),
                },
              ]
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
          dataSource={data}
        />
      </Form>
    </>
  );
};
