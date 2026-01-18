import { Form, Spin, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from 'src/components/button';
import { DisplayNotification } from 'src/components/notification/notification';
import { BasicInformation } from 'src/components/product-basic-info';
import { ProductImage } from 'src/components/product-image';
import { ProductDetailDesc } from 'src/components/productDetails';
import { ROUTES } from 'src/components/side-bar/types';
import { formatStringWithCommas } from 'src/constants/constants';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;

interface attachmentArr {
  fileUrl: string;
  imageName: string;
  fileType: string;
}

export const EditProduct = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const [form] = useForm();
  const [attachments, setAttachments] = useState<attachmentArr[] | []>([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [productDetailsLoading, setProductDetailsLoading] = useState(true);
  const [productCode, setProductCode] = useState({});

  useLayoutEffect(() => {
    if (location?.state?.id?.id) {
      dispatch(
        RequestAppAction.viewProduct({
          id: location?.state?.id?.id,
          cbSuccess: (res: any) => {
            let data = res?.data;
            setSelectedCategory(data?.subCategory);
            form.setFieldsValue({
              facilityName: data?.name,
              field: data?.field,
              industry: data?.industry,
              manufacturer: data?.manufacturer,
              countryOfOrigin: data?.country,
              category: data?.subCategory?.category?.id,
              unitOfMeasure: data?.measuringUnit,
              attributeName: data?.attributeName,
              attributeValue: data?.attributeValue,
              longDesc: data?.description,
              price: data?.price,
              stock: formatStringWithCommas(data?.stock),
            });
            setProductCode(data?.productCode);
            setAttachments(data?.attachment);
            setProductDetailsLoading(false);
          },
          cbFailure: (message: string) => {
            DisplayNotification({
              type: 'error',
              message: message,
            });
          },
        })
      );
    }
    return () => {
      setSelectedCategory(null);
    };
  }, []);

  const onFinishProductDetails = (values: any) => {
    if (attachments.length < 1) {
      form.setFields([
        {
          name: 'images',
          errors: [t('fields.imagesError')],
        },
      ]);
      return;
    }
    const {
      facilityName,
      field,
      industry,
      subCategory,
      manufacturer,
      countryOfOrigin,
      unitOfMeasure,
      attributeName,
      attributeValue,
      longDesc,
      price,
      stock,
      productCode,
    } = values;

    const stockToString = stock?.toString();
    const removeComaStock = stockToString?.replace(/,/g, '');

    const data = {
      name: facilityName,
      field: field,
      industry: industry,
      subCategory: subCategory,
      manufacturer: manufacturer,
      country: countryOfOrigin,
      measuringUnit: unitOfMeasure,
      attributeName: attributeName,
      attributeValue: attributeValue,
      description: longDesc,
      price: parseInt(price),
      stock: parseInt(removeComaStock),
      attachments: attachments.map((i) => i?.fileUrl),
      productCode: productCode,
    };

    dispatch(
      RequestAppAction.editProduct({
        data: data,
        id: location?.state?.id?.id,
        cbSuccess: () => {
          DisplayNotification({
            type: 'success',
            message: t('message.success'),
          });
          navigate(ROUTES.PRODUCT);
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

  return (
    <>
      <>
        <Spin spinning={productDetailsLoading}>
          <Form
            form={form}
            onFinish={onFinishProductDetails}
            requiredMark={false}
            scrollToFirstError
          >
            <div className="mt-4 h-100">
              <div
                style={{ overflow: 'hidden', height: window.innerHeight - 190 }}
                className="bg-light rounded-2 "
              >
                <div className="p-3 m-2 g-2 justify-content-between d-flex">
                  <div>
                    <Text className={styles.field_heading}>
                      {t('product.newProductAddition')}
                    </Text>
                  </div>
                  <div className="d-flex">
                    <div className="me-3">
                      <Button
                        title={t('buttons.cancel')}
                        btnClass="outlined_btn"
                        buttonType="button"
                        onBtnClick={() => navigate(-1)}
                      />
                    </div>
                    <Button
                      buttonType="submit"
                      title={t('buttons.review&Submit')}
                    />
                  </div>
                </div>
                <div
                  style={{
                    overflowY: 'auto',
                    paddingBottom: '5rem',
                    height: window.innerHeight - 190,
                  }}
                >
                  <BasicInformation
                    selectedCategory={selectedCategory}
                    form={form}
                    productCode={productCode}
                    setSelectedCategory={setSelectedCategory}
                  />

                  <ProductImage
                    attachments={attachments}
                    getAttachments={(val: any) => {
                      setAttachments(val);
                      form.setFields([
                        {
                          name: 'images',
                          errors: undefined,
                        },
                      ]);
                    }}
                  />

                  <ProductDetailDesc
                    heading={`${t('product.detailedDescription')}`}
                  />
                </div>
              </div>
            </div>
          </Form>
        </Spin>
      </>
    </>
  );
};
