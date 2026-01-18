import { Dropdown, Menu, Modal, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router-dom';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { SimpleTable } from 'src/components/simple-table';
import { StatusTag } from 'src/components/status-tag';
import { limit } from 'src/constants/endpoints';
import { ROLES } from 'src/constants/roles';
import { STATUS } from 'src/constants/status-types';
import { DataType, userParam } from 'src/constants/types';
import { options } from 'src/services/helper-functions';
import {
  getSupplierListData,
  getSupplierLoading,
} from 'src/store/selectors/features/supplierList';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';
import styles from './supplier.module.scss';

const { Text } = Typography;

export const Supplier: React.FC = () => {
  const { t } = useTranslation();

  const supplierList: any = useSelector(getSupplierListData);

  const [data, setData] = useState<any>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTab, setCurrentTab] = useState(STATUS.ALL);
  const isLoading = useSelector(getSupplierLoading);

  const authorizeStatus = (id: string, status: STATUS) => {
    dispatch(
      RequestAppAction.patchUserStatus({
        id: id,
        status: status,
        cbSuccess: () => {
          const params: { limit: number; page: number; status?: STATUS } = {
            limit: limit,
            page: currentPage,
          };
          if (currentTab !== STATUS.ALL) {
            params['status'] = currentTab;
          }
          dispatch(RequestAppAction.fetchSupplierData({ data: params }));
          DisplayNotification({
            type: 'success',
            message: t('status.success'),
          });
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  };

  const columns: ColumnsType<DataType> = [
    {
      title: t('tableColumns.name'),
      dataIndex: 'name',
      key: 'name',
      fixed: 'left',
      className: styles.table_header_text,
      render: (supplier) => (
        <span>
          <Text>{supplier ? supplier : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.facility'),
      dataIndex: 'organization',
      key: 'organization',
      fixed: 'left',
      className: styles.table_header_text,
      render: (organization) => (
        <span>
          <Text>{organization?.name ? organization?.name : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.email'),
      dataIndex: 'email',
      key: 'email',
      fixed: 'left',
      className: styles.table_header_text,
      render: (text) => (
        <span>
          <Text className={styles.toLowercase}>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.memberSince'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      fixed: 'left',
      className: styles.table_header_text,
      sorter: (a: any, b: any) => a.createdAt.length - b.createdAt.length,
      sortDirections: ['ascend', 'descend', 'ascend'],
      render: (date: any) => {
        const newDate = new Date(date);
        return (
          <span>
            <Text>{newDate.toLocaleDateString('en-US', options)}</Text>
          </span>
        );
      },
    },
    {
      title: t('tableColumns.status'),
      dataIndex: 'status',
      key: 'status',
      fixed: 'left',
      className: styles.table_header_text,
      render: (tags: string[], record: any) => (
        <div onClick={(e) => e.stopPropagation()}>
          <Dropdown
            trigger={['click']}
            overlay={
              <Menu>
                {tags.toString() === STATUS.PENDING ? (
                  <>
                    <Menu.Item
                      onClick={() => {
                        authorizeStatus(record.id, STATUS.ACTIVE);
                      }}
                      key="1"
                    >
                      {StatusTag(STATUS.ACTIVE)}
                    </Menu.Item>
                    <Menu.Item
                      onClick={() => {
                        authorizeStatus(record.id, STATUS.INACTIVE);
                      }}
                      key="2"
                    >
                      {StatusTag(STATUS.INACTIVE)}
                    </Menu.Item>
                  </>
                ) : tags.toString() === STATUS.INACTIVE ? (
                  <Menu.Item
                    onClick={() => {
                      authorizeStatus(record.id, STATUS.ACTIVE);
                    }}
                    key="1"
                  >
                    {StatusTag(STATUS.ACTIVE)}
                  </Menu.Item>
                ) : (
                  <Menu.Item
                    onClick={() => {
                      authorizeStatus(record.id, STATUS.INACTIVE);
                    }}
                    key="1"
                  >
                    {StatusTag(STATUS.INACTIVE)}
                  </Menu.Item>
                )}
              </Menu>
            }
            arrow
          >
            <span>{StatusTag(tags)}</span>
          </Dropdown>
        </div>
      ),
    },
  ];

  useLayoutEffect(() => {
    const params = {
      page: currentPage,
    };
    dispatch(RequestAppAction.fetchSupplierData({ data: params }));
  }, []);

  useEffect(() => {
    setData(supplierList ? supplierList : []);
  }, [supplierList]);

  const filterData = (string: STATUS) => {
    setCurrentPage(1);
    setCurrentTab(string);
    const params: userParam = {
      page: 1,
      limit: limit,
    };

    if (string !== STATUS.ALL) {
      params['status'] = string;
    }
    dispatch(RequestAppAction.fetchSupplierData({ data: params }));
  };

  const tableButtons = [
    {
      title: t('tabButtons.all'),
      status: STATUS.ALL,
      onPress: () => {
        filterData(STATUS.ALL);
      },
    },
    {
      title: t('tabButtons.active'),
      status: STATUS.ACTIVE,
      onPress: () => {
        filterData(STATUS.ACTIVE);
      },
    },
    {
      title: t('tabButtons.inactive'),
      status: STATUS.INACTIVE,
      onPress: () => {
        filterData(STATUS.INACTIVE);
      },
    },
    {
      title: t('tabButtons.pending'),
      status: STATUS.PENDING,
      onPress: () => {
        filterData(STATUS.PENDING);
      },
    },
  ];

  const onClickRow = (record: any) => {
    const path = generatePath(ROUTES.SUPPLIERBYID.replace(':id', record.id));

    navigate(path, { state: { id: record.id, status: record.status } });
  };

  const deleteRow = (id: string) => {
    Modal.confirm({
      title: t('delete.title'),
      content: t('delete.content'),
      okType: 'danger',
      icon: null,
      okButtonProps: {
        style: { backgroundColor: Colors.red, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk: () => {
        dispatch(
          RequestAppAction.putDeleteRow({
            id: id,
            cbSuccess: () => {
              const params: userParam = {
                page: currentPage,
                limit: limit,
              };
              if (currentTab !== STATUS.ALL) {
                params['status'] = currentTab;
              }
              dispatch(RequestAppAction.fetchSupplierData({ data: params }));
            },
          })
        );
      },
    });
  };

  const handlePage = (e: number) => {
    const params: userParam = {
      page: e,
      limit: limit,
    };
    if (currentTab !== STATUS.ALL) {
      params['status'] = currentTab;
    }
    setCurrentPage(e);
    dispatch(RequestAppAction.fetchSupplierData({ data: params }));
  };

  return (
    <>
      <div
        style={{
          height: window.innerHeight - 190,
        }}
        className="bg-light overflow-y-auto pb-2 p-3 rounded-2 "
      >
        <SimpleTable
          loading={isLoading}
          currentPage={currentPage}
          onChangePage={handlePage}
          totalPages={data?.meta?.totalRecords}
          onClickRow={onClickRow}
          checkBox={'false'}
          data={data?.items ? data?.items : []}
          tableButtons={tableButtons}
          columns={columns}
          deleteRow={deleteRow}
          userType={ROLES.SUPPLIER}
        />
      </div>
    </>
  );
};
