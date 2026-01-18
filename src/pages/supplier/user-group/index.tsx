import { Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { NewUserTable } from 'src/components/new-user-table';
import { PAGINATION } from 'src/constants/constants';
import { newUserType } from 'src/constants/types';
import { getLoginData } from 'src/store/selectors/features/login';
import { getManagedUserRolesData } from 'src/store/selectors/features/managedUserRole';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;


interface modalProps {
  openModal: (string: string) => void;
  closeModal: () => void;
}

export const UserGroup = ({ modalRef }: any) => {
  const { t } = useTranslation();
  const userData = useSelector(getLoginData);
  const roleData: any = useSelector(getManagedUserRolesData);
  const [editRoleId, setEditRoleId] = useState<any>(null);
  const dispatch = useDispatch();

  const columns: ColumnsType<newUserType> = [
    {
      title: t('tableColumns.title'),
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
      title: t('tableColumns.desc'),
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

  const toggleModal = () => {
    setEditRoleId(null);
    setTimeout(() => {
      modalRef?.current?.openModal(t('modal.createNewGroup'));
    }, 100);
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
    <div className="bg-light p-3 px-x h-100 rounded-1">
      <div>
        <NewUserTable
          onEdit={(e: any) => {
            dispatch(
              RequestAppAction.fetchUserFeatures({
                data: e?.id,
                cbSuccess: () => {
                  setEditRoleId(e);
                  toggleModal();
                  modalRef?.current?.openModal(t('modal.editGroup'));
                },
              })
            );
          }}
          columns={columns}
          totalPages={0}
          data={roleData?.items ?? []}
        />
      </div>
    </div>
  );
};
