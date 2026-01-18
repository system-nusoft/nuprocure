import { Typography } from 'antd';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddToLibrary,
  Device,
  Heart,
  ManageProposal,
  MyLibrary,
  RightArrow,
} from 'src/assets/svg/index';
import NavCard from 'src/components/nav-card';
import { ROUTES } from 'src/components/side-bar/types';
import { PAGINATION, validatePermission } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { PERMISSIONS_SLUG } from 'src/constants/status-types';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import styles from './dashboard.module.scss';

const { Text } = Typography;

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const userData = useSelector(getLoginData);
  const initialData: any = useSelector(getUserData);
  const userPermissions: any = useSelector(getUserData);

  useEffect(() => {
    dispatch(
      RequestAppAction.fetchGetUser({
        id: userData?.id,
      })
    );
    dispatch(
      RequestAppAction.fetchConversation({
        id: userData?.id,
        query: PAGINATION,
      })
    );
  }, []);

  const supplierProductItems = [
    {
      heading: t('dashboardSuppliers.myLibrary'),
      icon: <MyLibrary className={styles.small_icon} />,
      text: 'Entire listing of products range',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.READ_PRODUCT,
        userPermissions?.createdBy
      ),
      navigation: ROUTES.PRODUCT,
    },
    {
      heading: t('dashboardSuppliers.toLibrary'),
      icon: <AddToLibrary className={styles.small_icon} />,
      text: 'Add new products into your library',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.CREATE_PRODUCT,
        userPermissions?.createdBy
      ),
      navigation: ROUTES.ADDPRODUCT,
    },
  ];

  const supplierProposeItems = [
    {
      heading: t('dashboardSuppliers.manageProposal'),
      icon: <ManageProposal className={styles.small_icon} />,
      text: 'Manage your proposals',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.READ_PROPOSALS,
        userPermissions?.createdBy
      ),
      navigation: ROUTES.PROPOSAL,
    },
    {
      heading: t('dashboardSuppliers.addEditProposal'),
      icon: <ManageProposal className={styles.small_icon} />,
      text: 'Create New Proposals',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.CREATE_PROPOSALS,
        userPermissions?.createdBy
      ),
      navigation: ROUTES.ADDPROPOSAL,
    },
  ];

  const buyerProposeItems = [
    {
      heading: t('dashboardBuyers.productLibrary'),
      icon: <Heart />,
      text: t('dashboardBuyers.selectYourCategories'),
      disable: false,
      navigation: ROUTES.PRODUCTWISHLIST,
    },
    {
      heading: t('dashboardBuyers.viewProposal'),
      icon: <ManageProposal className={styles.small_icon} />,
      text: t('dashboardBuyers.viewProposalDesc'),
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.READ_PROPOSALS,
        userPermissions?.createdBy
      ),
      navigation: ROUTES.PROPOSAL,
    },
  ];

  const connectItems = [
    {
      heading: t('dashboardSuppliers.manageConnect'),
      icon: <Device />,
      text: 'search/connect with facilities across the region',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.READ_CONNECT,
        userPermissions?.createdBy
      ),
      navigation:
        userData?.type === ROLES.SUPPLIER
          ? ROUTES.CONNECTBUYERS
          : ROUTES.CONNECTSUPPLIERS,
    },
  ];

  return (
    <>
      <div className="row p-2">
        <>
          <div className="col-sm-12 my-2 p-0 col-md-12 col-lg-12">
            <NavCard items={connectItems} heading={t('connect.heading')} />
            {initialData?.type === ROLES.SUPPLIER ? (
              <NavCard
                items={supplierProposeItems}
                heading={t('proposal.heading')}
              />
            ) : (
              <NavCard
                items={buyerProposeItems}
                heading={t('proposal.heading')}
              />
            )}
            {initialData?.type === ROLES.SUPPLIER ? (
              <NavCard
                items={supplierProductItems}
                heading={t('product.dashboardHeading')}
              />
            ) : (
              <></>
            )}
          </div>

          <div className="col-sm-12 rounded-3 pb-3  bg-light">
            <div className="py-3">
              <Text className={styles.helper_card_heading}>
                {t('dashboardSuppliers.getToknowProcuremint')}
              </Text>
            </div>
            <div className="row align-items-start">
              <div className="col-sm-12  col-md-6">
                <div className={styles.card_box}>
                  <div className="flex-row d-flex align-items-center my-2 mb-2">
                    <Text className={styles.helper_inner_heading}>
                      {t('dashboardSuppliers.gettingStartedWithProcuremint')}
                    </Text>
                    <RightArrow />
                  </div>
                  <div className="d-flex flex-column">
                    <Text className={styles.helper_inner_text}>
                      {t('dashboardCommon.takeTour')}
                    </Text>
                  </div>
                </div>
              </div>
              <div className="col-sm-12 col-md-6">
                <div className={styles.card_box}>
                  {initialData?.type === ROLES.BUYER ? (
                    <>
                      <div className="flex-row d-flex align-items-center my-2">
                        <Text className={styles.helper_inner_heading}>
                          {t('dashboardSuppliers.connectingWithSuppliers')}
                        </Text>
                        <RightArrow />
                      </div>
                      <div className="d-flex flex-column">
                        <Text className={styles.helper_inner_text}>
                          {t('dashboardCommon.guideSuppliers')}
                        </Text>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex-row d-flex align-items-center my-2">
                        <Text className={styles.helper_inner_heading}>
                          {t('dashboardSuppliers.connectingWithBuyers')}
                        </Text>
                        <RightArrow />
                      </div>
                      <div className="d-flex flex-column">
                        <Text className={styles.helper_inner_text}>
                          {t('dashboardCommon.guideBuyers')}
                        </Text>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
    </>
  );
};
