import { Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import Button from 'src/components/button';
import { PhModal } from 'src/components/modal';
import { NewGroupForm } from 'src/components/new-group-form';
import { NewUserTable } from 'src/components/new-user-table';
import { DisplayNotification } from 'src/components/notification/notification';
import TableButtons from 'src/components/table-button';
import { PAGINATION, validatePermission } from 'src/constants/constants';
import { PERMISSIONS, PERMISSIONS_SLUG } from 'src/constants/status-types';
import { newUserType } from 'src/constants/types';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import { getManagedUserRolesData } from 'src/store/selectors/features/managedUserRole';
import RequestAppAction from 'src/store/slices/appActions';

import styles from './styles.module.scss';

const { Text } = Typography;

export const columnsGroup: ColumnsType<newUserType> = [
  {
    title: 'Title',
    dataIndex: 'name',
    key: 'name',
    fixed: 'left',
    className: styles.table_header_text,
    render: (title) => (
      <span>
        <Text>{title ? title : '-'}</Text>
      </span>
    ),
  },
  {
    title: 'Description',
    dataIndex: 'description',
    key: 'description',
    className: styles.table_header_text,
    render: (text) => (
      <span>
        <Text>{text ? text : '-'}</Text>
      </span>
    ),
  },
];

interface modalRef {
  openModal: (string: string) => void;
  closeModal: () => void;
}

export const UserManagementGroup: React.FC = () => {
  const { t } = useTranslation();

  const modalRefGroups = useRef<modalRef | null>();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const roleData: any = useSelector(getManagedUserRolesData);
  const [editRoleId, setEditRoleId] = useState<any>(null);
  const userPermissions: any = useSelector(getUserData);
  const [page, setPage] = useState(1);
  const [userGroupPage, setUserGroupPage] = useState(1);

  const toggleGroupModal = () => {
    setEditRoleId(null);
    setTimeout(() => {
      modalRefGroups.current?.openModal(t('modal.createNewGroup'));
    }, 100);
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

  const onFinish = (
    val: any,
    data: [{ id: string; permission: PERMISSIONS[] }]
  ) => {
    const param = data
      ?.map((i) => ({
        featureId: i?.id,
        selectedOperations:
          i?.permission?.includes(PERMISSIONS.CREATE) &&
            !i?.permission?.includes(PERMISSIONS.READ)
            ? [...i.permission, PERMISSIONS.READ]
            : i?.permission,
      }))
      .filter(
        (i: { selectedOperations: Array<PERMISSIONS | null> }) =>
          i?.selectedOperations?.length > 0
      );

    const mappings = {
      mappings: param,
      name: val?.group,
      description: val?.desc,
    };

    if (param && param?.length > 0) {
      if (editRoleId?.id) {
        dispatch(
          RequestAppAction.postFeatures({
            id: editRoleId?.id,
            data: mappings,
            cbSuccess: () => {
              DisplayNotification({
                type: 'success',
                message: t('message.success'),
              });
              modalRefGroups?.current?.closeModal();
              dispatch(
                RequestAppAction.getManagedUserRole({
                  id: userData?.id,
                  meta: { ...PAGINATION, page: userGroupPage },
                })
              );
            },
            cbFailure: (e: string) => {
              DisplayNotification({ type: 'error', message: e });
            },
          })
        );
      } else {
        dispatch(
          RequestAppAction.postManagedUserRole({
            data: mappings,
            id: userData?.id,
            cbSuccess: () => {
              modalRefGroups?.current?.closeModal();
              DisplayNotification({
                type: 'success',
                message: t('message.success'),
              });
              dispatch(
                RequestAppAction.getManagedUserRole({
                  id: userData?.id,
                  meta: { ...PAGINATION, page: userGroupPage },
                })
              );
            },
            cbFailure: (e: string) => {
              DisplayNotification({ type: 'error', message: e });
            },
          })
        );
      }
    }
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
          className="bg-light p-3 pb-5 overflow-hidden rounded-1 mt-4"
        >
          <div
            style={{ paddingBottom: '1rem' }}
            className="row d-flex justify-content-between"
          >
            <div className="col-auto d-flex d-row">
              <TableButtons
                data={[{ title: t('userGroup.title') }]}
                currentTab={t('userGroup.title')}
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
                  onBtnClick={toggleGroupModal}
                  title={t('modal.addNewGroup')}
                />
              </div>
            </div>
          </div>
          <PhModal okText="send Invite" ref={modalRefGroups}>
            <div>
              <NewGroupForm
                initialValues={editRoleId}
                onFinish={onFinish}
                closeModal={() => modalRefGroups?.current?.closeModal()}
              />
            </div>
          </PhModal>
          <div className=" h-100 overflow-y-auto">
            <NewUserTable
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
              onEdit={(e: any) => {
                dispatch(
                  RequestAppAction.fetchUserFeatures({
                    data: e?.id,
                    cbSuccess: () => {
                      setEditRoleId(e);

                      modalRefGroups.current?.openModal(t('modal.editGroup'));
                    },
                  })
                );
              }}
              currentPage={userGroupPage}
              onChangePage={(e: number) => {
                dispatch(
                  RequestAppAction.getManagedUserRole({
                    id: userData?.id,
                    meta: { ...PAGINATION, page: e },
                    cbSuccess: () => {
                      setUserGroupPage(e);
                    },
                  })
                );
              }}
              columns={columnsGroup}
              totalPages={roleData?.meta?.totalItems}
              data={roleData?.items ?? []}
            />
          </div>
        </div>
      </>
    </>
  );
};
