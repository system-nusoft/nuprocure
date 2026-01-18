import { Checkbox, Form, Table, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { PERMISSIONS } from 'src/constants/status-types';
import { getAvailablePermissionsData } from 'src/store/selectors/features/availablePermissions';
import { getFeatureData } from 'src/store/selectors/features/features';
import { getUserPermissionData } from 'src/store/selectors/features/userPermissions';
import Button from '../button';
import { InputForm } from '../input-form';
import styles from './styles.module.scss';

const { Text } = Typography;

interface groupProps {
  onFinish?: any;
  initialValues?: any;
  closeModal?: () => void;
}

export const NewGroupForm = ({
  onFinish,
  initialValues,
  closeModal,
}: groupProps) => {
  const { t } = useTranslation();
  const [form] = useForm();
  const features: any = useSelector(getFeatureData);
  const [data, setData]: any = useState([]);
  const permissions: any = useSelector(getUserPermissionData);
  const availablePermissions: any = useSelector(getAvailablePermissionsData);

  const onSelectChange = (
    recordKey: any,
    permission: PERMISSIONS,
    index: number
  ) => {
    if (isChecked(index, permission)) {
      removePermission(recordKey?.id, permission);
    } else {
      addPermission(recordKey?.id, permission);
    }
  };

  const removePermission = (id: string, permissionStatus: PERMISSIONS) => {
    const myData: any = data?.map(
      (i: { id: string; permission: Array<PERMISSIONS> }) => {
        if (i?.id === id) {
          return {
            ...i,
            permission: i?.permission?.filter(
              (item: PERMISSIONS) => item !== permissionStatus
            ),
          };
        }

        return i;
      }
    );

    setData(myData);
  };

  const addPermission = (id: string, permission: PERMISSIONS) => {
    const myData: any = data?.map((i: { id: string; permission: any }) => {
      if (i?.id === id) {
        return {
          ...i,
          permission: [...i.permission, permission],
        };
      }

      return i;
    });

    setData(myData);
  };

  const isChecked = (index: number, permission: PERMISSIONS) => {
    const arr = data[index]?.permission;

    if (arr?.filter((i: PERMISSIONS) => i === permission)?.length > 0) {
      return true;
    }

    return false;
  };

  useEffect(() => {
    if (features) {
      const newData = features?.map((i: any) => ({ ...i, permission: [] }));

      setData(newData);
    }
  }, [features, permissions]);

  const updatePermissions = () => {
    if (initialValues) {
      const updatedPermissionsArray = data?.map((permission: any) => {
        const matchingUser = permissions.find(
          (user: any) => user?.feature === permission?.name
        );

        if (matchingUser) {
          return {
            ...permission,
            permission: matchingUser?.operations,
          };
        }

        return permission;
      });

      setData(updatedPermissionsArray);
    }
  };

  useEffect(() => {
    if (permissions && features) {
      setTimeout(() => {
        updatePermissions();
      }, 100);
    }
  }, [permissions]);

  const isPermissionsAvailable = (status: string) => {
    if (
      availablePermissions?.some((it: any) => it.operations.includes(status))
    ) {
      return false;
    }

    return true;
  };

  return (
    <Form
      form={form}
      onFinish={(val: any) => onFinish(val, data)}
      name="userDetails"
      requiredMark={false}
    >
      <>
        <InputForm
          initialValue={initialValues?.name}
          name="group"
          placeholder={t('fields.group')}
          label={t('fields.group')}
        />
        <InputForm
          initialValue={initialValues?.description}
          name="desc"
          placeholder={t('fields.description')}
          label={t('fields.description')}
        />
        <div className="w-100">
          <div className="border mt-3 border-lightBOrder w-100 rounded-2">
            <Table
              rowKey={(row: { id: string }) => row?.id}
              pagination={false}
              columns={[
                {
                  title: '',
                  key: 'name',
                  dataIndex: 'name',
                  fixed: 'left',
                  width: 180,

                  render: (record) => (
                    <Text className={styles.role_text}>{record}</Text>
                  ),
                },
                {
                  title: t('table.create'),
                  key: 'create',
                  fixed: 'left',
                  dataIndex: 'create',
                  width: 70,
                  align: 'center',
                  className: styles.table_text,
                  render: (_, record, index) => (
                    <Checkbox
                      disabled={isPermissionsAvailable(PERMISSIONS.CREATE)}
                      checked={isChecked(index, PERMISSIONS.CREATE)}
                      onChange={() =>
                        onSelectChange(record, PERMISSIONS.CREATE, index)
                      }
                    />
                  ),
                },
                {
                  title: t('table.read'),
                  key: 'read',
                  fixed: 'left',
                  dataIndex: 'read',
                  width: 70,
                  align: 'center',
                  className: styles.table_text,
                  render: (_, record, index) => (
                    <Checkbox
                      disabled={isPermissionsAvailable(PERMISSIONS.READ)}
                      checked={isChecked(index, PERMISSIONS.READ)}
                      onChange={() =>
                        onSelectChange(record, PERMISSIONS.READ, index)
                      }
                    />
                  ),
                },
                {
                  title: t('table.update'),
                  key: 'update',
                  fixed: 'left',
                  dataIndex: 'update',
                  width: 70,
                  align: 'center',
                  className: styles.table_text,
                  render: (_, record, index) => (
                    <Checkbox
                      disabled={isPermissionsAvailable(PERMISSIONS.UPDATE)}
                      checked={isChecked(index, PERMISSIONS.UPDATE)}
                      onChange={() =>
                        onSelectChange(record, PERMISSIONS.UPDATE, index)
                      }
                    />
                  ),
                },
                {
                  title: t('table.delete'),
                  key: 'fullAccess',
                  fixed: 'left',
                  dataIndex: 'fullAccess',
                  width: 70,
                  align: 'center',
                  className: styles.table_text,
                  render: (_, record, index) => (
                    <Checkbox
                      disabled={isPermissionsAvailable(PERMISSIONS.DELETE)}
                      checked={isChecked(index, PERMISSIONS.DELETE)}
                      onChange={() =>
                        onSelectChange(record, PERMISSIONS.DELETE, index)
                      }
                    />
                  ),
                },
              ]}
              dataSource={data ? data : []}
            />
          </div>
        </div>
      </>
      <div className="d-flex flex-row-reverse mt-3">
        <div className="col-auto ms-3 ">
          <Button title="Save" buttonType="submit" />
        </div>
        <div className="col-auto">
          <Button
            onBtnClick={closeModal}
            title="Cancel"
            btnClass="outlined_btn"
            buttonType="button"
          />
        </div>
      </div>
    </Form>
  );
};
