import { Spin, Tooltip, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { generatePath, useNavigate } from 'react-router-dom';
import { LeftArrow, RightArrow } from 'src/assets/svg';
import Button from 'src/components/button';
import { ProductReviewDetails } from 'src/components/product-review-image';
import { ROUTES } from 'src/components/side-bar/types';
import { ROLES } from 'src/constants/roles';
import { getBuyerOrganizationsData } from 'src/store/selectors/features/getBuyerOrganizations';
import { getLoginData } from 'src/store/selectors/features/login';
import {
  viewProductData,
  viewProductsLoading,
} from 'src/store/selectors/features/viewProduct';
import { getWistlistData } from 'src/store/selectors/features/wishlistSelector';
import RequestAppAction from 'src/store/slices/appActions';
import { clearBuyerOrganization } from 'src/store/slices/features/getBuyerOrganizations';
import styles from './styles.module.scss';

const { Text } = Typography;

export const ProductDetails = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isLoading = useSelector(viewProductsLoading);
  const productData: any = useSelector(viewProductData);
  const user = useSelector(getLoginData);
  const dispatch = useDispatch();
  const organizations: any = useSelector(getBuyerOrganizationsData);
  const wishlist: any = useSelector(getWistlistData);
  const [isLoadingOrganization, setIsLoadingOrganization] = useState(false);

  const onClickEdit = (id: { id: string }) => {
    const path = generatePath(ROUTES.EDITPRODUCT.replace(':id', id?.id));
    navigate(path, {
      state: {
        id: id,
      },
    });
  };

  const fetchOrganizations = () => {
    setIsLoadingOrganization(true);
    dispatch(
      RequestAppAction.getBuyerOrganizations({
        data: { subCategoryId: productData?.subCategory?.id },
        cbSuccess: () => {
          setIsLoadingOrganization(false);
        },
        cbFailure: () => {
          setIsLoadingOrganization(false);
        },
      })
    );
  };

  useEffect(() => {
    if (productData?.subCategory?.id) {
      fetchOrganizations();
    }
  }, [productData]);

  useEffect(() => {
    return () => {
      dispatch(clearBuyerOrganization());
    };
  }, []);

  return (
    <>
      <>
        <Spin spinning={isLoading || isLoadingOrganization}>
          <div className="my-2">
            <div className="bg-light  p-2  rounded-1 d-flex justify-content-center  align-items-center">
              <div className="row w-100  d-flex justify-content-between align-items-center">
                <div className="col-auto ">
                  <div className="flex-row d-flex">
                    <div
                      onClick={() => navigate(-1)}
                      className="cursor_pointer align-items-center mt-1 me-2"
                    >
                      <div className="p-1 rounded-1 align-items-center d-flex bg-background">
                        <LeftArrow />
                      </div>
                    </div>
                    <div className="align-items-center">
                      <div className="p-1  align-items-center d-flex">
                        <Text className={styles.tab_heading}>
                          {t('product.newProductAddition')}
                        </Text>
                        <RightArrow />
                      </div>
                    </div>
                    <div className="d-flex p-1  align-items-center">
                      <Text className={styles.tab_heading}>
                        {t('product.review')}
                      </Text>
                    </div>
                  </div>
                </div>

                <div className="col-auto d-flex gap-2 ">
                  {user?.type === ROLES.SUPPLIER && (
                    <>
                      <Button
                        onBtnClick={() => {
                          onClickEdit(productData);
                        }}
                        title="Edit"
                        btnClass="white_btn"
                      />
                      {organizations?.length > 0 && (
                        <Tooltip
                          title={
                            organizations?.length < 1
                              ? 'No facility looking for this product yet'
                              : ''
                          }
                        >
                          <div>
                            <Button
                              onBtnClick={() =>
                                navigate(ROUTES.ADDPROPOSAL, {
                                  state: { productData },
                                })
                              }
                              disabled={
                                organizations?.length < 1 ||
                                !productData ||
                                isLoadingOrganization
                              }
                              title="Send As Proposal"
                            />
                          </div>
                        </Tooltip>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              style={{
                height: window.innerHeight - 220,
                overflowY: 'auto',
                paddingBottom: '5rem',
                overflowX: 'hidden',
              }}
              className="bg-light "
            >
              <ProductReviewDetails />
            </div>
          </div>
        </Spin>
      </>
    </>
  );
};
