import { Checkbox, Form, Select } from 'antd';
import { Rule } from 'antd/es/form';
import { useForm } from 'antd/es/form/Form';
import { useEffect, useState } from 'react';
import { filterOption } from 'src/constants/constants';
import styles from './select-styles.module.scss';

interface props {
  name: string;
  rules?: Rule[];
  disabled?: boolean;
  placeholder?: string;
  data?: any[];
  onSelect?: (val: string) => void;
  currentTab?: string;
  onClear: () => void;
}

const DropDownSearch = ({
  name,
  rules,
  disabled,
  placeholder,
  data,
  onSelect,
  onClear,
  currentTab,
}: props) => {
  const [selectedValue, setSelectedValue] = useState({ label: '', value: '' });
  const [form] = useForm();

  useEffect(() => {
    if (currentTab) {
      setSelectedValue({ label: '', value: '' });
      form.setFieldValue(name, null);
    }
  }, [currentTab]);

  return (
    <>
      <Form style={{ margin: 0 }} form={form}>
        <Form.Item
          name={name}
          rules={rules}
          colon={false}
          className={`${styles.form}`}
        >
          <Select
            disabled={disabled}
            showSearch
            placeholder={placeholder}
            allowClear
            onClear={() => {
              form.setFieldValue(name, null);
              setSelectedValue({ label: '', value: '' });
              if (onClear) onClear();
            }}
            filterOption={filterOption}
            onSelect={(val, defaultValue) => {
              setSelectedValue(defaultValue);
              if (onSelect) onSelect(val);
            }}
            optionRender={(menu) => (
              <div key={menu?.value} className="row">
                <div className="col-auto d-flex">
                  <Checkbox checked={selectedValue?.value === menu?.value} />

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
      </Form>
    </>
  );
};

export default DropDownSearch;
