import {
  Checkbox,
  Form,
  FormInstance,
  Select,
  TableColumnsType,
  Tag,
  Typography,
} from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CloseCircle } from 'src/assets/svg';
import { getBuyerOrganizationsData } from 'src/store/selectors/features/getBuyerOrganizations';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './select-styles.module.scss';
interface props {
  name: string;
  label: string;
  initialValue?: { name: string } | any;
  rules?: any[];
  placeholder?: string;
  getBuyerOrganization: (arr: any) => void;
  disabled?: boolean;
  form?: FormInstance<any>;
  subCategoryId?: string;
  locationState: any[];
}

interface params {
  search?: string;
  subCategoryId?: string;
  city?: string;
  country?: string;
  state?: string;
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
    },
    {
      title: 'price',
      dataIndex: 'price',
      width: 200,
      fixed: 'right',
    },
  ];

const { Text } = Typography;
export const FacilitySearchCheckBox = ({
  name,
  label,
  initialValue,
  rules,
  placeholder,
  getBuyerOrganization,
  disabled,
  form,
  subCategoryId,
  locationState,
}: props) => {
  const [selectedBuyerOrganizations, setSelectedBuyerOrganizations] = useState<
    { id?: string; name?: string }[] | []
  >([]);
  const [searchVal, setSearchVal] = useState('');
  const dispatch = useDispatch();
  const data: any = useSelector(getBuyerOrganizationsData);

  const onChange = (val: any, defaultType: DefaultOptionType) => {
    if (selectedBuyerOrganizations?.some((item) => item?.id === val)) {
      setSelectedBuyerOrganizations(
        selectedBuyerOrganizations?.filter((i) => i?.id !== val)
      );
    } else {
      const arr = [...selectedBuyerOrganizations];
      arr.push({ id: val, name: defaultType?.label || val });
      setSelectedBuyerOrganizations(arr);
    }

    const data: params = {};

    if (locationState?.length > 0) {
      const { city_0, state_0, country_0 } = locationState[0];
      data['city'] = city_0 || state_0;
      data['country'] = country_0;
      data['state'] = state_0;
    }

    if (subCategoryId) {
      data['subCategoryId'] = subCategoryId;
    }
    dispatch(RequestAppAction.getBuyerOrganizations({ data: data }));
  };

  useEffect(() => {
    getBuyerOrganization(selectedBuyerOrganizations);
  }, [selectedBuyerOrganizations]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const data: params = {};
      if (locationState?.length > 0) {
        const { city_0, state_0, country_0 } = locationState[0];
        data['city'] = city_0 || state_0;
        data['country'] = country_0;
        data['state'] = state_0;

        setSelectedBuyerOrganizations([]);
        form?.setFieldValue(name, null);
      }

      if (searchVal?.length > 0) {
        data['search'] = searchVal;
      }
      if (subCategoryId) {
        data['subCategoryId'] = subCategoryId;
      }

      dispatch(RequestAppAction.getBuyerOrganizations({ data: data }));
    }, 600);

    return () => {
      clearTimeout(timeout);
    };
  }, [searchVal, locationState]);

  useEffect(() => {
    if (initialValue) {
      setSelectedBuyerOrganizations(initialValue);
      setSearchVal(initialValue[0]?.organization?.name);
    }
  }, [initialValue]);

  return (
    <div className="rounded-2 mx-4 px-3">
      <div className="row">
        <div className="col-12">
          <Form.Item
            name={name}
            label={<span className={styles.form_label}>{label}</span>}
            rules={rules}
            labelCol={{ span: 24 }}
            colon={false}
            className={`${styles.form}`}
          >
            <Select
              disabled={disabled}
              showSearch
              searchValue={searchVal}
              placeholder={placeholder}
              allowClear
              onClear={() => {
                setSelectedBuyerOrganizations([]);
              }}
              filterOption={false}
              onSearch={(val) => {
                setSearchVal(val);
              }}
              onSelect={(val, defaultValue) => {
                onChange(val, defaultValue);
              }}
              optionRender={(menu) => (
                <div key={menu?.value} className="row">
                  <div className="col-auto d-flex">
                    <Checkbox
                      checked={selectedBuyerOrganizations?.some(
                        (i) => i?.id === menu?.value
                      )}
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
        </div>
        <div className="row g-2 ms-2">
          {selectedBuyerOrganizations?.length > 0 &&
            selectedBuyerOrganizations?.map((item: any) => {
              return (
                <div className="col-auto position-relative">
                  <Tag>
                    {item?.name
                      ? item?.name?.split(' ')[0]
                      : item?.organization?.name?.split(' ')[0]}
                  </Tag>
                  {!disabled && (
                    <span
                      style={{ top: -10, right: 0 }}
                      onClick={() => {
                        if (item?.organization) {
                          const newValue = selectedBuyerOrganizations.filter(
                            (i) => i.id !== item?.organization?.id
                          );
                          form?.setFieldValue(name, newValue);
                          setSelectedBuyerOrganizations(newValue);
                        } else {
                          const newValue = selectedBuyerOrganizations.filter(
                            (i) => i.id !== item?.id
                          );
                          form?.setFieldValue(name, newValue);
                          setSelectedBuyerOrganizations(newValue);
                        }
                      }}
                      className="position-absolute  cursor_pointer"
                    >
                      <CloseCircle />
                    </span>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
