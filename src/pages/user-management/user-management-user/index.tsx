import { Modal, Spin, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import Button from 'src/components/button';
import { PhModal } from 'src/components/modal';
import { NewUserForm } from 'src/components/new-user-form';
import { NewUserTable } from 'src/components/new-user-table';
import { StatusTag } from 'src/components/status-tag';
import TableButtons from 'src/components/table-button';
import { PAGINATION, validatePermission } from 'src/constants/constants';
import { PERMISSIONS_SLUG } from 'src/constants/status-types';
import { newUserType } from 'src/constants/types';
import { options } from 'src/services/helper-functions';
import { getAddUserLoading } from 'src/store/selectors/features/addUser';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import { getManagedUsersData } from 'src/store/selectors/features/managedUser';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';
import Colors from 'src/themes/colors';

const { Text } = Typography;

interface modalRef {
  openModal: (string: string) => void;
  closeModal: () => void;
}

export const UserManagementUser: React.FC = () => {
  const { t } = useTranslation();

  const modalRef = useRef<modalRef | null>();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const managedUsers: any = useSelector(getManagedUsersData);
  const [editValues, setEditValues] = useState(null);
  const userPermissions: any = useSelector(getUserData);
  const isLoading = useSelector(getAddUserLoading);
  const [page, setPage] = useState(1);

  const columns: ColumnsType<newUserType> = [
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
      title: t('tableColumns.desg'),
      dataIndex: 'designation',
      key: 'designation',
      fixed: 'left',
      className: styles.table_header_text,
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.dept'),
      dataIndex: 'department',
      key: 'department',
      className: styles.table_header_text,
      render: (text) => (
        <span>
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.memberSince'),
      dataIndex: 'createdAt',
      key: 'createdAt',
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
      className: styles.table_header_text,
      render: (tags: string[]) => <span>{StatusTag(tags)}</span>,
    },
  ];

  const toggleModal = () => {
    setEditValues(null);
    setTimeout(() => {
      modalRef.current?.openModal(t('modal.createNewUser'));
    }, 200);
  };

  useEffect(() => {
    dispatch(
      RequestAppAction.getManagedUserRole({
        id: userData?.id,
        meta: PAGINATION,
      })
    );
    dispatch(
      RequestAppAction.fetchManagedUser({ id: userData?.id, page: page })
    );
  }, []);

  const deleteRole = (id: string) => {
    Modal.confirm({
      type: 'warn',
      title: t('modal.confirmUserDelete'),
      content: t('modal.action'),
      okButtonProps: {
        style: { background: Colors.primary, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk() {
        dispatch(
          RequestAppAction.deleteUser({
            id: id,
            cbSuccess: () => {
              dispatch(
                RequestAppAction.fetchManagedUser({
                  id: userData?.id,
                  page: page,
                })
              );
            },
          })
        );
      },
    });
  };

  useEffect(() => {
    dispatch(
      RequestAppAction.getManagedUserRole({
        id: userData?.id,
        meta: PAGINATION,
      })
    );
    dispatch(RequestAppAction.fetchFeatures());
    dispatch(RequestAppAction.fetchAvailablePermissions());
  }, []);

  return (
    <>
      <>
        <div
          style={{
            height: window.innerHeight - 190,
          }}
          className="bg-light p-3 overflow-y-auto rounded-1 mt-4"
        >
          <div
            style={{ paddingBottom: '1rem' }}
            className="row d-flex justify-content-between"
          >
            <div className="col-auto d-flex d-row">
              <TableButtons
                data={[{ title: t('user.title') }]}
                currentTab={t('user.title')}
              />
            </div>
            <div className="col-auto d-flex d-row">
              <div className="ms-2">
                <Button
                  disabled={
                    !validatePermission(
                      userPermissions?.role,
                      PERMISSIONS_SLUG.CREATE_USERS,
                      userPermissions?.createdBy
                    )
                  }
                  onBtnClick={toggleModal}
                  title={`${t('modal.addNewUser')}`}
                />
              </div>
            </div>
          </div>
          <PhModal okText="send Invite" ref={modalRef}>
            <div>
              <Spin spinning={isLoading}>
                <NewUserForm
                  page={page}
                  editValues={editValues}
                  initialValues={editValues}
                  onCancel={() => {
                    modalRef.current?.closeModal();
                  }}
                />
              </Spin>
            </div>
          </PhModal>

          <>
            <NewUserTable
              columns={columns}
              onChangePage={(e: number) => {
                setPage(e);
              }}
              disableEdit={
                !validatePermission(
                  userPermissions?.role,
                  PERMISSIONS_SLUG.UPDATE_USERS,
                  userPermissions?.createdBy
                )
              }
              disableDelete={
                !validatePermission(
                  userPermissions?.role,
                  PERMISSIONS_SLUG.DELETE_USERS_BY_ID,
                  userPermissions?.createdBy
                )
              }
              onClickRow={(e: any) => {
                setEditValues(e);
                setTimeout(() => {
                  modalRef.current?.openModal('Edit User');
                }, 200);
              }}
              deleteRow={(id: string) => {
                deleteRole(id);
              }}
              totalPages={managedUsers?.meta?.totalItems}
              data={managedUsers ? managedUsers?.items : []}
            />
          </>
        </div>
      </>
    </>
  );
};
