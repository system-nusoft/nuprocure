import { Form, InputNumber, Select, Typography } from 'antd';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import countryList from 'react-select-country-list';
import { filterOption, handleNumberFormat } from 'src/constants/constants';
import { INDUSTRY_TYPES, MEASURE_UNIT } from 'src/constants/status-types';
import { getCategoriesData } from 'src/store/selectors/features/getCategories';
import { getSubCategoriesData } from 'src/store/selectors/features/getSubCategories';
import RequestAppAction from 'src/store/slices/appActions';
import PhDropDown from '../dropdown';
import { InputForm } from '../input-form';
import { DisplayNotification } from '../notification/notification';
import styles from './styles.module.scss';

const { Text } = Typography;
const { Option } = Select;

interface FormProp {
  form?: any;
  selectedCategory?: any;
  setSelectedCategory?: (val: null) => void;
  productCode?: {} | { id: string };
}
export const BasicInformation = ({
  form,
  selectedCategory,
  productCode,
  setSelectedCategory,
}: FormProp) => {
  const dispatch = useDispatch();
  const categoriesList: any = useSelector(getCategoriesData);
  const subCategoriesList: any = useSelector(getSubCategoriesData);
  const options = useMemo(() => countryList().getData(), []);
  const [countries, setCountries] = useState<{ label: string }[] | []>([]);
  const [productCodeList, setProductCodeList] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    if (options) {
      setCountries(options);
    }
  }, [options]);

  useLayoutEffect(() => {
    dispatch(RequestAppAction.getCategories());
  }, []);

  const handleCategorySelect = (selected: any) => {
    dispatch(
      RequestAppAction.getSubCategories({
        id: selected,
        cbSuccess: (res: {
          data: {
            subCategory: { id: string }[];
            productCode: { id: string }[];
          };
        }) => {
          if (selectedCategory && setSelectedCategory) {
            form.setFieldValue('subCategory', selectedCategory?.id);
            form.setFieldValue('productCode', null);
            setProductCodeList([]);
            const products: any = res?.data?.subCategory?.filter(
              (i: { id: string }) => i?.id === selectedCategory?.id
            );

            setProductCodeList(products[0]?.productCode);
            setSelectedCategory(null);
          } else {
            form.setFieldValue('subCategory', null);
            form.setFieldValue('productCode', null);
            setProductCodeList([]);
          }
        },
        cbFailure: (e: string) => {
          DisplayNotification({
            type: 'error',
            message: e,
          });
          form.setFieldValue('subCategory', null);
          form.setFieldValue('productCode', null);
          setProductCodeList([]);
        },
      })
    );
  };

  useEffect(() => {
    if (selectedCategory) {
      handleCategorySelect(selectedCategory?.category?.id);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (productCode && 'id' in productCode && productCodeList?.length > 0) {
      form.setFieldValue('productCode', productCode?.id);
    }
  }, [productCode, productCodeList]);

  const handleSubCategory = (value: any) => {
    form.setFieldValue('productCode', null);
    const products = subCategoriesList?.subCategory?.filter(
      (i: { id: string }) => i?.id === value
    );

    setProductCodeList(products[0]?.productCode);
  };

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

  return (
    <div className="bg-background rounded-2 mx-4 p-3 my-4">
      <Text className={styles.heading}>{t('product.basicInformation')}</Text>
      <div className="row">
        <div className="col-6">
          <InputForm
            name="facilityName"
            label={t('fields.productName')}
            rules={[{ required: true, message: t('fields.productNameError') }]}
            placeholder={t('fields.productName')}
          />
        </div>
      </div>
      <div className="row">
        <div className="col-6 mt-2">
          <InputForm
            name="field"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.itemDescError') }]}
            label={t('fields.itemDesc')}
            placeholder={t('fields.itemDesc')}
          />
        </div>
        <div className="col-6 mt-2">
          <Form.Item
            name="industry"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.industryError') }]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.industry')}
                </Text>
              </div>
            }
          >
            <Select
              showSearch
              filterOption={filterOption}
              placeholder={t('fields.industry')}
              options={Object.values(INDUSTRY_TYPES).map((item: string) => ({
                label: item,
                value: item,
              }))}
            />
          </Form.Item>
        </div>
      </div>
      <div className="row">
        <div className="col-4">
          <Form.Item
            name="category"
            labelCol={{ span: 24 }}
            rules={[
              { required: true, message: t('fields.medicalSpecialityError') },
            ]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.medicalSpeciality')}
                </Text>
              </div>
            }
          >
            <Select
              showSearch
              filterOption={filterOption}
              placeholder={t('fields.selectMedicalSpeciality')}
              onChange={(selected) => handleCategorySelect(selected)}
              options={
                categoriesList
                  ? categoriesList?.map((i: { name: string; id: string }) => ({
                    label: i?.name,
                    value: i?.id,
                  }))
                  : []
              }
            />
          </Form.Item>
        </div>
        <div className="col-4">
          <Form.Item
            name="subCategory"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.deviceNameError') }]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.deviceName')}
                </Text>
              </div>
            }
          >
            <Select
              onChange={handleSubCategory}
              placeholder={t('fields.selectDeviceName')}
              showSearch
              filterOption={filterOption}
              options={
                subCategoriesList?.subCategory
                  ? subCategoriesList?.subCategory?.map(
                    (i: { name: string; id: string }) => ({
                      label: i?.name,
                      value: i?.id,
                    })
                  )
                  : []
              }
            />
          </Form.Item>
        </div>
        <div className="col-4">
          <Form.Item
            name="productCode"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.productCodeError') }]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.productCode')}
                </Text>
              </div>
            }
          >
            <Select
              showSearch
              filterOption={filterOption}
              options={
                productCodeList
                  ? productCodeList?.map((i: { name: string; id: string }) => ({
                    label: i?.name,
                    value: i?.id,
                  }))
                  : []
              }
              placeholder={t('fields.productCode')}
            />
          </Form.Item>
        </div>
      </div>
      <div className="row">
        <div className="col-4">
          <InputForm
            name="manufacturer"
            labelCol={{ span: 24 }}
            rules={[{ required: true, message: t('fields.manufacturerError') }]}
            label={t('fields.manufacturer')}
            placeholder={t('fields.manufacturer')}
          />
        </div>
        <div className="col-4">
          <Form.Item
            name="countryOfOrigin"
            labelCol={{ span: 24 }}
            rules={[
              { required: true, message: t('fields.countryOfOriginError') },
            ]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.countryOfOrigin')}
                </Text>
              </div>
            }
          >
            <PhDropDown
              value=""
              showSearch
              allowClear
              onClear={() => {
                setCountries(options);
              }}
              onBlur={() => {
                setCountries(options);
              }}
              filterOption={filterOption}
              options={countries}
            />
          </Form.Item>
        </div>
        <div className="col-4">
          <Form.Item
            name="unitOfMeasure"
            labelCol={{ span: 24 }}
            rules={[
              { required: true, message: t('fields.unitOfMeasureError') },
            ]}
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>
                  {t('fields.unitOfMeasure')}
                </Text>
              </div>
            }
          >
            <Select
              showSearch
              placeholder={t('fields.unitOfMeasure')}
              filterOption={filterOption}
              options={Object.values(MEASURE_UNIT).map((item: string) => ({
                label: item,
                value: item,
              }))}
            />
          </Form.Item>
        </div>
      </div>
      <div className="row">
        <div className="col-12">
          <Text className={styles.heading}>
            {t('product.additionalAttributes')}
          </Text>
        </div>
        <div className="col-12 mt-2">
          <Text className={styles.desc}>
            {t('product.additionalAttributesDesc')}
          </Text>
        </div>
      </div>
      <div className="row">
        <div className="col-6">
          <InputForm
            name="attributeName"
            label={t('fields.attributeName')}
            className="mt-4"
            rules={[
              { required: true, message: t('fields.attributeNameError') },
            ]}
            placeholder={t('fields.attributeName')}
          />
        </div>
        <div className="col-6">
          <InputForm
            name="attributeValue"
            label={t('fields.attributeValue')}
            className="mt-4"
            rules={[
              { required: true, message: t('fields.attributeValueError') },
            ]}
            placeholder={t('fields.attributeValue')}
          />
        </div>
        <div className="col-6">
          <InputForm
            onlyNumbers
            onInput={handleNumberFormat}
            name="stock"
            label={t('fields.stock')}
            className="mt-4"
            rules={[{ required: true, message: t('fields.stockError') }]}
            placeholder={t('fields.stock')}
          />
        </div>
        <div className="col-6">
          <Form.Item
            name="price"
            label={
              <div className={styles.label_div}>
                <Text className={styles.form_label}>{t('fields.price')}</Text>
              </div>
            }
            labelCol={{ span: 24 }}
            className="mt-4"
            rules={[{ required: true, message: t('fields.priceError') }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              inputMode="none"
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
              onInput={formatNumber}
              placeholder={t('fields.price')}
            />
          </Form.Item>
        </div>
      </div>
    </div>
  );
};
