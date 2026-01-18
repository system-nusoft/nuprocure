import {
  Checkbox,
  Form,
  InputNumber,
  Select,
  Table,
  TableColumnsType,
  Tooltip,
  Typography,
} from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { CloseCircle } from 'src/assets/svg';
import {
  getProductsListingData,
  getProductsLoading,
} from 'src/store/selectors/features/getProducts';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './select-styles.module.scss';

interface props {
  name: string;
  initialValue?: [
    {
      product: { id: string; name: string };
      id: string;
      price: number;
      quantity: number;
    }
  ];
  rules?: any[];
  placeholder?: string;
  getProduct: (arr: any, values: any) => void;
  form: any;
  initialValueProps?: any;
  initialValueCompareValue?: [{}];
}

const columns: TableColumnsType<{
  items: string;
  quantity: string;
  price: string | number;
}> = [
    {
      title: 'Items',
      dataIndex: 'items',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      width: 200,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      width: 200,
    },
  ];

const { Text } = Typography;
export const SelectCheckBoxSerach = ({
  name,
  initialValue,
  rules,
  placeholder,
  getProduct,
  form,
  initialValueCompareValue,
  initialValueProps,
}: props) => {
  const { t } = useTranslation();
  const [selectedProducts, setSelectedProducts] = useState<any>([]);
  const [compareProducts, setCompareProducts] = useState<any>([]);
  const [searchVal, setSearchVal] = useState('');
  const user = useSelector(getLoginData);
  const dispatch = useDispatch();
  const data: any = useSelector(getProductsListingData);
  const loading = useSelector(getProductsLoading);

  useEffect(() => {
    if (initialValue) {
      setSelectedProducts(
        initialValue?.map((i) => ({
          id: i?.product?.id,
          name: i?.product?.name,
          price: i?.price,
          stock: i?.quantity,
        }))
      );
      setCompareProducts(initialValueCompareValue);
    }
  }, [initialValue]);

  useEffect(() => {
    if (Array.isArray(initialValueProps) && initialValueProps?.length > 0) {
      setSelectedProducts(
        initialValueProps?.map((i: any) => ({
          id: i?.id,
          name: i?.attributeName,
          price: i?.price,
          stock: i?.stock,
        }))
      );
      setCompareProducts(initialValueProps);
    }
  }, []);

  const onChange = (val: any) => {
    if (val) {
      if (
        selectedProducts.filter((i: { id: string }) => i.id === val)?.length > 0
      ) {
        setSelectedProducts(
          selectedProducts.filter((i: { id: string }) => i.id !== val)
        );
        setCompareProducts(
          compareProducts.filter((i: { id: string }) => i.id !== val)
        );
      } else {
        const product = data?.filter((i: { id: string }) => i.id === val);
        setSelectedProducts((pre: any) => [...pre, ...product]);
        setCompareProducts((pre: any) => [...pre, ...product]);
      }
    } else {
      setSelectedProducts([]);
      setCompareProducts([]);
    }
  };

  useEffect(() => {
    getProduct(selectedProducts, compareProducts);
  }, [selectedProducts]);

  const formatNumber = (value: string): string => {
    if (!value) return '';
    const parts = value.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (parts.length > 1) {
      parts[1] = parts[1].slice(0, 2);
      return `${parts[0]}.${parts[1]}`;
    }
    return parts[0];
  };
  const formatNumberStock = (value: string): string => {
    if (!value) return '';
    const parts = value.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (
      parts.join('.') +
      (parts.length === 1 ? '' : parts[1].length === 1 ? '0' : '')
    );
  };

  const updatedColumns = columns.map((column: any) => {
    if (column.dataIndex === 'price') {
      return {
        ...column,
        render: (text: string, rec: any) => (
          <div className="position-relative">
            {initialValueProps ? (
              <> </>
            ) : (
              <div
                onClick={() => {
                  form.setFieldValue(`price_${rec?.id}`, null);
                  setCompareProducts(
                    compareProducts.filter(
                      (i: { id: string }) => i.id !== rec?.id
                    )
                  );
                  setSelectedProducts(
                    selectedProducts.filter(
                      (i: { id: string }) => i.id !== rec?.id
                    )
                  );
                }}
                style={{
                  top: '-1rem',
                  right: '-0.8rem',
                  zIndex: 1,
                }}
                className="position-absolute"
              >
                <CloseCircle />
              </div>
            )}

            <Form.Item style={{ marginBottom: 0 }} name={`price_${rec?.id}`}>
              <InputNumber
                style={{ width: '100%' }}
                onKeyDown={(event) => {
                  const key = event.key;

                  if (
                    !/[0-9]/.test(key) &&
                    key !== 'ArrowLeft' && // Allow left arrow
                    key !== 'ArrowRight' &&
                    key !== '.'
                  ) {
                    if (event.key !== 'Backspace') event.preventDefault();
                  }
                }}
                formatter={(value) => `$ ${formatNumber(String(value))}`}
                onChange={(e) => {
                  const updatedItems = selectedProducts.map(
                    (item: { id: string; price: number }) => {
                      // If the item's id matches the id you want to change
                      if (item.id === rec?.id) {
                        // Change 123 to the desired id
                        // Return a new object with the updated price
                        return { ...item, price: e };
                      } else {
                        // Otherwise, return the original item without changes
                        return item;
                      }
                    }
                  );
                  setSelectedProducts(updatedItems);
                }}
                type=""
                defaultValue={text}
              />
            </Form.Item>
          </div>
        ),
      };
    }

    if (column.dataIndex === 'quantity') {
      return {
        ...column,
        render: (text: string, rec: any) => (
          <div>
            <Form.Item style={{ marginBottom: 0 }} name={`qty_${rec?.id}`}>
              <Tooltip
                color={'red'}
                title={t('message.qtyError', {
                  qty: compareProducts?.filter(
                    (i: { id: string }) => i?.id === rec?.id
                  )[0]?.stock,
                })}
                visible={compareProducts?.some(
                  (i: { id: string; stock: number; quantity: number }) =>
                    i?.id === rec?.id && i?.stock < parseInt(text)
                )}
              >
                <InputNumber
                  formatter={(value) => `${formatNumberStock(String(value))}`}
                  onKeyDown={(event) => {
                    const key = event.key;

                    if (
                      !/[0-9]/.test(key) &&
                      key !== 'ArrowLeft' && // Allow left arrow
                      key !== 'ArrowRight'
                    ) {
                      if (event.key !== 'Backspace') event.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const updatedItems = selectedProducts.map(
                      (item: { id: string; stock: number }) => {
                        // If the item's id matches the id you want to change
                        if (item.id === rec?.id) {
                          // Change 123 to the desired id
                          // Return a new object with the updated price
                          return { ...item, stock: e };
                        } else {
                          // Otherwise, return the original item without changes
                          return item;
                        }
                      }
                    );

                    setSelectedProducts(updatedItems);
                  }}
                  type=""
                  defaultValue={text}
                />
              </Tooltip>
            </Form.Item>
          </div>
        ),
      };
    }

    return column;
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(
        RequestAppAction.getProductsListing({ id: user?.id, search: searchVal })
      );
    }, 600);

    return () => {
      clearTimeout(timeout);
    };
  }, [searchVal]);

  function clearSelectedProducts() {
    selectedProducts.map((item: { id: string }) => {
      form.setFieldValue(`price_${item?.id}`, null);
    });
  }

  return (
    <div className="rounded-2 mx-4 px-1">
      <div className="row">
        <div className="col-12">
          {!initialValueProps && (
            <Form.Item
              name={name}
              initialValue={initialValue}
              rules={rules}
              labelCol={{ span: 24 }}
              colon={false}
              className={`${styles.form}`}
            >
              <Select
                disabled={initialValueProps ? true : false}
                placeholder={placeholder}
                allowClear
                onClear={() => {
                  setCompareProducts([]);
                  setSelectedProducts([]);
                  clearSelectedProducts();
                }}
                onSelect={(value) => {
                  onChange(value);
                }}
                loading={loading}
                filterOption={false}
                onSearch={(val) => {
                  setSearchVal(val);
                }}
                optionRender={(menu) => (
                  <div className="row">
                    <div className="col-auto d-flex">
                      <Checkbox
                        checked={
                          selectedProducts.filter(
                            (i: { name: string; id: string }) =>
                              i.id === menu.value
                          )?.length > 0
                        }
                      />
                      <div className={`col-auto mx-2 ${styles.drop_down_text}`}>
                        {menu?.label}
                      </div>
                    </div>
                  </div>
                )}
                options={
                  data
                    ? data.map((item: { name: string; id: string }) => ({
                      label: item.name,
                      value: item.id,
                    }))
                    : []
                }
              />
            </Form.Item>
          )}
        </div>
        {selectedProducts && selectedProducts?.length > 0 ? (
          <div className={styles.list_div}>
            <div>
              <Text className={styles.heading}>
                {t('proposal.productList')}
              </Text>
            </div>

            <Table
              pagination={false}
              columns={[...updatedColumns]}
              dataSource={selectedProducts?.map(
                (i: {
                  name: string;
                  stock: string | number;
                  price: number | string;
                  id: string;
                }) => ({
                  items: i?.name,
                  quantity: i?.stock,
                  price: i?.price,
                  id: i?.id,
                })
              )}
            />
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};
