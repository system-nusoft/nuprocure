import { Form, Typography } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Button from 'src/components/button';
import { DisplayNotification } from 'src/components/notification/notification';
import { BasicInformation } from 'src/components/product-basic-info';
import { ProductImage } from 'src/components/product-image';
import { ProductDetailDesc } from 'src/components/productDetails';
import { ROUTES } from 'src/components/side-bar/types';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './styles.module.scss';

const { Text } = Typography;

interface attachmentArr {
  fileUrl: string;
  imageName: string;
  fileType: string;
}

export const AddNewProduct = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [form] = useForm();
  const user = useSelector(getLoginData);
  const [attachments, setAttachments] = useState<attachmentArr[] | []>([]);

  const onFinishProductDetails = (values: any) => {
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
      price: price,
      stock: parseInt(removeComaStock),
      productCode: productCode,
      attachments: attachments.map((i) => i?.fileUrl),
    };

    dispatch(
      RequestAppAction.addProduct({
        data: data,
        id: user?.id,
        cbSuccess: () => {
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
                <BasicInformation form={form} />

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
      </>
    </>
  );
};
