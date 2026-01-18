import { Divider, Spin, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Carousel } from 'react-responsive-carousel';
import { useLocation, useNavigate } from 'react-router-dom';
import { PDFIcon } from 'src/assets/svg';
import {
  viewProductData,
  viewProductsLoading,
} from 'src/store/selectors/features/viewProduct';
import RequestAppAction from 'src/store/slices/appActions';
import { clearViewProduct } from 'src/store/slices/features/viewProduct';
import Colors from 'src/themes/colors';
import { DisplayNotification } from '../notification/notification';
import styles from './styles.module.scss';
const { Text } = Typography;

export const ProductReviewDetails = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const productData: any = useSelector(viewProductData);
  const isLoading = useSelector(viewProductsLoading);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    dispatch(
      RequestAppAction.viewProduct({
        id: location?.state?.id,
        cbSuccess: () => {
          setImageLoading(false);
        },
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
          setImageLoading(false);
        },
      })
    );
    return () => {
      dispatch(clearViewProduct());
    };
  }, []);

  return (
    <Spin spinning={isLoading}>
      <div className="row p-2">
        <div className="col-5">
          <div className="p-1 w-100  d-flex align-items-center justify-content-center">
            <Spin spinning={imageLoading} style={{ minHeight: '25rem' }}>
              <Carousel
                showStatus={false}
                renderArrowPrev={(clickHandler, hasPrev) => {
                  return (
                    <div
                      className="py-2 justify-content-center align-items-center"
                      style={{
                        cursor: 'pointer',
                        top: '50%',
                        display: hasPrev ? 'block' : 'none',
                        position: 'absolute',
                        left: 10,
                        zIndex: 100,
                        background: Colors.white,
                        boxShadow: '0.1rem 0.2rem 0.4rem rgba(0, 0, 0, 0.3)',
                        borderRadius: '0.3rem',
                      }}
                      onClick={clickHandler}
                    >
                      <div>
                        <img
                          style={{ height: '1.5rem' }}
                          src={require('../../assets/images/leftCircle.png')}
                        />
                      </div>
                    </div>
                  );
                }}
                renderArrowNext={(clickHandler, hasNext) => {
                  return (
                    <div
                      className="py-2 justify-content-center align-items-center"
                      style={{
                        cursor: 'pointer',
                        top: '50%',
                        display: hasNext ? 'block' : 'none',
                        position: 'absolute',
                        background: Colors.white,
                        boxShadow: '0.1rem 0.2rem 0.4rem rgba(0, 0, 0, 0.3)',
                        right: 5,
                        borderRadius: '0.3rem',
                      }}
                      onClick={clickHandler}
                    >
                      <img
                        style={{ height: '1.5rem' }}
                        src={require('../../assets/images/rightCircle.png')}
                      />
                    </div>
                  );
                }}
                className={
                  'd-flex justify-content-center align-items-start flex-column'
                }
              >
                {productData?.attachment?.map((i: { fileUrl: string }) => (
                  <div key={Math.random()}>
                    {i?.fileUrl?.endsWith('.pdf') ? (
                      <a
                        download={i?.fileUrl}
                        onClick={() => window.open(i?.fileUrl)}
                        style={{ height: '20rem', minWidth: '15rem' }}
                        className="d-flex align-items-center  justify-content-center"
                      >
                        <PDFIcon />
                      </a>
                    ) : (
                      <img
                        style={{ maxHeight: '30rem' }}
                        key={Math.random()}
                        src={i?.fileUrl}
                      />
                    )}
                  </div>
                ))}
              </Carousel>
            </Spin>
          </div>
        </div>
        <div className="col-6">
          <div className="pt-1">
            <div>
              <Text className={styles.product_heading}>
                {productData?.name}
              </Text>
            </div>

            <div className="my-2">
              <Text className={styles.detail}>
                {t('product.field')}{' '}
                <Text className={styles.detail_bold}>{productData?.field}</Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={styles.detail}>
                {t('product.industry')}{' '}
                <Text className={styles.detail_bold}>
                  {productData?.industry}
                </Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={styles.detail}>
                {t('fields.medicalSpeciality')}:{' '}
                <Text className={styles.detail_bold}>
                  {productData?.subCategory?.category?.name}
                </Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={`${styles.detail}`}>
                {t('fields.deviceName')}:{' '}
                <Text className={styles.detail_bold}>
                  {productData?.subCategory?.name}{' '}
                </Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={styles.detail}>
                {t('fields.productCode')}:{' '}
                <Text className={styles.detail_bold}>
                  {productData?.productCode?.name}
                </Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={styles.detail}>
                {t('product.manufacturer')}{' '}
                <Text className={styles.detail_bold}>
                  {productData?.manufacturer}
                </Text>
              </Text>
            </div>
            <div className="my-2">
              <Text className={styles.detail}>
                {t('product.measuringUnit')}{' '}
                <Text className={styles.detail_bold}>
                  {productData?.measuringUnit}
                </Text>
              </Text>
            </div>
            <div className="mt-2">
              <Text className={styles.detail}>
                {t('product.country')}{' '}
                <Text className={styles.detail_bold}>
                  {productData?.country}
                </Text>
              </Text>
            </div>
            <div style={{ marginTop: '-0.5rem', marginBottom: '-0.8rem' }}>
              <Divider />
            </div>
          </div>
        </div>
        <div className="p-2 px-4">
          <div style={{ marginTop: '-0.5rem', marginBottom: '-0.8rem' }}>
            <Divider />
          </div>
          <div>
            <Text className={styles.secondary_heading}>
              {t('product.productDescription')}
            </Text>
            <div>
              <Text className={styles.product_desc}>
                {productData?.description}
              </Text>
            </div>
            <div style={{ marginTop: '-0.5rem', marginBottom: '-0.8rem' }}>
              <Divider />
            </div>
            <Text className={styles.secondary_heading}>
              {t('product.productFeatures')}
            </Text>
            <div className="row">
              <div className="col-6">
                <div className="row my-2">
                  <div className="col-6">
                    <Text className={styles.sub_heading}>
                      {t('product.fieldHeading')}
                    </Text>
                  </div>
                  <div className="col-6">
                    <Text className={styles.sub_value}>
                      {productData?.field}
                    </Text>
                  </div>
                </div>
                <div className="row my-2">
                  <div className="col-6">
                    <Text className={styles.sub_heading}>
                      {t('product.industryHeading')}
                    </Text>
                  </div>
                  <div className="col-6">
                    <Text className={styles.sub_value}>
                      {productData?.industry}
                    </Text>
                  </div>
                </div>
                <div className="row   my-2">
                  <div className="col-6">
                    <Text className={styles.sub_heading}>
                      {t('product.type')}
                    </Text>
                  </div>
                  <div className="col-6">
                    <Text className={styles.sub_value}>
                      {productData?.user?.type}
                    </Text>
                  </div>
                </div>

                <div className="row   my-2">
                  <div className="col-6">
                    <Text className={styles.sub_heading}>
                      {t('product.attributeName')}
                    </Text>
                  </div>
                  <div className="col-6">
                    <Text className={styles.sub_value}>
                      {productData?.attributeName}
                    </Text>
                  </div>
                </div>
                <div className="row   my-2">
                  <div className="col-6">
                    <Text className={styles.sub_heading}>
                      {t('product.attributeValue')}
                    </Text>
                  </div>
                  <div className="col-6">
                    <Text className={styles.sub_value}>
                      {productData?.attributeValue}
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Spin>
  );
};
