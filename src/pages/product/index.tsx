import { Input, Modal, Spin, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router-dom';
import { Search } from 'src/assets/svg';
import Button from 'src/components/button';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { SimpleTable } from 'src/components/simple-table';
import TableButtons from 'src/components/table-button';
import {
  formatStringWithCommas,
  validatePermission,
} from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { ROLES } from 'src/constants/roles';
import { PERMISSIONS_SLUG } from 'src/constants/status-types';
import { DataType } from 'src/constants/types';
import { options } from 'src/services/helper-functions';
import {
  getProductsData,
  getProductsLoading,
} from 'src/store/selectors/features/getProducts';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';

const { Text } = Typography;


export const Product: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useSelector(getLoginData);
  const productsListing: any = useSelector(getProductsData);
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState<any>(null);
  const dispatch = useDispatch();
  const [searchInput, setSearchInput] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const isLoading = useSelector(getProductsLoading);
  const userPermissions: any = useSelector(getUserData);

  const columns: ColumnsType<DataType> = [
    {
      title: t('tableColumns.name'),
      dataIndex: 'name',
      key: 'name',
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.dept'),
      dataIndex: 'field',
      key: 'field',
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.industry'),
      dataIndex: 'industry',
      key: 'industry',
      render: (text) => (
        <span className="ms-4">
          <Text>{text ? text : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.quantity'),
      dataIndex: 'stock',
      key: 'stock',
      render: (text) => (
        <span>
          <Text>{text ? `${formatStringWithCommas(text)}` : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.price'),
      dataIndex: 'price',
      key: 'price',
      render: (text) => (
        <span>
          <Text>{text ? `$${formatStringWithCommas(text)}` : '-'}</Text>
        </span>
      ),
    },
    {
      title: t('tableColumns.created'),
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      sorter: (a: any, b: any) => a.createdAt.length - b.createdAt.length,
      sortDirections: ['ascend', 'descend', 'ascend'],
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

  const tableButtons = [
    {
      title: t('product.allProducts'),
    },
  ];

  useLayoutEffect(() => {
    const params = {
      page: currentPage,
      limit: limit,
    };
    dispatch(
      RequestAppAction.getProducts({
        data: params,
        id: user?.id,
        cbSuccess: () => {
          setListLoading(false);
        },
        cbFailure: () => {
          setListLoading(false);
        },
      })
    );
  }, []);

  useEffect(() => {
    setData(productsListing ? productsListing : null);
  }, [productsListing]);

  const handlePage = (e: number) => {
    const params = {
      page: e,
      limit: limit,
    };
    setCurrentPage(e);
    dispatch(RequestAppAction.getProducts({ data: params, id: user?.id }));
  };

  const deleteProduct = (id: string) => {
    Modal.confirm({
      type: 'warn',
      title: t('modal.confirmProductDelete'),
      content: t('modal.action'),
      okButtonProps: {
        style: { background: Colors.primary, color: Colors.white },
      },
      cancelButtonProps: {
        style: { borderColor: Colors.primary, color: Colors.primary },
      },
      onOk: () => {
        dispatch(
          RequestAppAction.deleteProduct({
            id: id,
            cbSuccess: () => {
              DisplayNotification({
                type: 'success',
                message: t('product.productDeleted'),
              });
              const params = {
                page: currentPage,
                limit: limit,
              };
              dispatch(
                RequestAppAction.getProducts({ data: params, id: user?.id })
              );
            },
          })
        );
      },
    });
  };

  const onClickRow = (record: any) => {
    if (
      validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.CREATE_PRODUCT,
        userPermissions?.createdBy
      )
    ) {
      const path = generatePath(
        ROUTES.PRODUCTDETAILS.replace(':id', record.id)
      );
      navigate(path, {
        state: {
          id: record.id,
          status: record.status,
        },
      });
    }
  };

  const [currentTab, setCurrentTab] = useState(tableButtons[0].title);

  useEffect(() => {
    const search = setTimeout(() => {
      const meta: { page: number; limit?: number; search?: string } = {
        page: currentPage,
        limit: limit,
      };
      if (searchInput.length > 0) {
        meta['search'] = searchInput;
      }

      dispatch(
        RequestAppAction.getProducts({
          id: user?.id,
          data: meta,
          cbSuccess: () => {
            setListLoading(false);
          },
          cbFailure: () => {
            setListLoading(false);
          },
        })
      );
    }, 800);

    return () => {
      clearTimeout(search);
    };
  }, [searchInput]);

  const onEdit = (id: { id: string }) => {
    const path = generatePath(ROUTES.EDITPRODUCT.replace(':id', id?.id));
    navigate(path, {
      state: {
        id: id,
      },
    });
  };
  return (
    <>
      <>
        <div className="mt-4 h-100">
          <div
            style={{
              height: window.innerHeight - 190,
            }}
            className="bg-light overflow-auto rounded-2 "
          >
            <div
              style={{ paddingBottom: '0.75rem' }}
              className="px-3 pt-3 d-flex justify-content-between"
            >
              <div className="d-flex">
                <TableButtons
                  data={tableButtons}
                  currentTab={currentTab}
                  onPress={setCurrentTab}
                />
              </div>
              <div className="d-flex  ">
                <div className="d-flex align-items-center">
                  {isSearchVisible && (
                    <div className="me-2">
                      <Input
                        placeholder={t('fields.search')}
                        value={searchInput}
                        onChange={(e) => {
                          setSearchInput(e.target.value);
                        }}
                      />
                    </div>
                  )}
                  <div
                    className="bg-background rounded-2 cursor_pointer me-2 p-2"
                    onClick={() => setIsSearchVisible(!isSearchVisible)}
                  >
                    <Search />
                  </div>
                </div>

                {user?.type === ROLES.SUPPLIER && (
                  <Button
                    disabled={
                      !validatePermission(
                        userPermissions?.role,
                        PERMISSIONS_SLUG.CREATE_PRODUCT,
                        userPermissions?.createdBy
                      )
                    }
                    onBtnClick={() => navigate(ROUTES.ADDPRODUCT)}
                    title={t('product.addNewProduct')}
                  />
                )}
              </div>
            </div>
            <div className="p-1 px-3">
              <Spin spinning={listLoading}>
                <SimpleTable
                  checkBox="false"
                  columns={columns}
                  onClickRow={onClickRow}
                  onChangePage={handlePage}
                  deleteRow={deleteProduct}
                  disableEdit={
                    !validatePermission(
                      userPermissions?.role,
                      PERMISSIONS_SLUG.UPDATE_PRODUCT_BY_ID,
                      userPermissions?.createdBy
                    )
                  }
                  disableDelete={
                    !validatePermission(
                      userPermissions?.role,
                      PERMISSIONS_SLUG.DELETE_PRODUCT_BY_ID,
                      userPermissions?.createdBy
                    )
                  }
                  actions={user?.type === ROLES?.BUYER ? 'null' : 'true'}
                  onEditRow={onEdit}
                  data={data?.items ?? []}
                  totalPages={data?.meta?.totalItems}
                  currentPage={currentPage}
                  loading={isLoading}
                  key={'1'}
                />
              </Spin>
            </div>
          </div>
        </div>
      </>
    </>
  );
};
