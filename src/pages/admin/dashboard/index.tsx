import { Spin, Typography } from 'antd';
import React, { useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  AdminManagement,
  Customers,
  Device,
  Invoice,
} from 'src/assets/svg/index';
import ManageCard from 'src/components/manage-card';
import NavCard from 'src/components/nav-card';
import { DisplayNotification } from 'src/components/notification/notification';
import { ROUTES } from 'src/components/side-bar/types';
import { validatePermission } from 'src/constants/constants';
import { ROLES } from 'src/constants/roles';
import { PERMISSIONS_SLUG } from 'src/constants/status-types';
import {
  adminDashboardLoading,
  getAdminDashboardCount,
} from 'src/store/selectors/features/adminDashboardCount';
import { getUserData } from 'src/store/selectors/features/getUser';
import { getLoginData } from 'src/store/selectors/features/login';
import RequestAppAction from 'src/store/slices/appActions';
import Colors from 'src/themes/colors';

const { Text } = Typography;

interface cardProps {
  count: string | number;
  heading: string;
  text: string;
  className: 'orange_card_div' | 'blue_card_div' | 'simple_card_div';
  onPress: () => void;
  disabled: boolean;
  pending?: string | null;
}

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const userPermissions: any = useSelector(getUserData);
  const dispatch = useDispatch();
  const DashboardCount: any = useSelector(getAdminDashboardCount);
  const isLoading = useSelector(adminDashboardLoading);
  const user = useSelector(getLoginData);
  const navigate = useNavigate();

  useLayoutEffect(() => {
    dispatch(
      RequestAppAction.fetchDashboardCount({
        cbFailure: (message: string) => {
          DisplayNotification({
            type: 'error',
            message: message,
          });
        },
      })
    );
  }, []);

  const SupplierItems = [
    {
      heading: t('dashboardAdmin.allSuppliers'),
      icon: <AdminManagement fill={Colors.iconColor} />,
      text: t('dashboardAdmin.supplierText'),
      disable: false,
      navigation: ROUTES.SUPPLIER,
    },
    {
      heading: t('dashboardAdmin.allMessages'),
      icon: <Invoice fill={Colors.iconColor} />,
      text: t('dashboardAdmin.comingSoon'),
      disable: true,
    },
  ];
  const BuyersItems = [
    {
      heading: t('dashboardAdmin.allBuyers'),
      icon: <Customers fill={Colors.iconColor} />,
      text: t('dashboardAdmin.buyerText'),
      disable: false,
      navigation: ROUTES.BUYER,
    },
    {
      heading: t('dashboardAdmin.allMessages'),
      icon: <Invoice fill={Colors.iconColor} />,
      text: t('dashboardAdmin.comingSoon'),
      disable: true,
    },
  ];

  const connectItems = [
    {
      heading: t('dashboardSuppliers.manageConnect'),
      icon: <Device />,
      text: 'search/connect with facilities across the region',
      disable: !validatePermission(
        userPermissions?.role,
        PERMISSIONS_SLUG.CREATE_PROPOSALS,
        userPermissions?.createdBy
      ),
      navigation:
        user?.type === ROLES?.SUPPLIER
          ? ROUTES.CONNECTBUYERS
          : ROUTES.CONNECTSUPPLIERS,
    },
  ];

  const topCard: Array<cardProps> = [
    {
      heading: t('dashboardAdmin.buyers'),
      text: t('dashboardAdmin.buyersText'),
      className: 'simple_card_div',
      count: DashboardCount?.BUYER?.count ? DashboardCount?.BUYER?.count : 0,
      pending: DashboardCount?.BUYER?.pending
        ? DashboardCount?.BUYER?.pending
        : null,
      onPress: () => {
        navigate(ROUTES.BUYER, { state: 'pending' });
      },
      disabled: false,
    },
    {
      heading: t('dashboardAdmin.suppliers'),
      text: t('dashboardAdmin.suppliersText'),
      className: 'simple_card_div',
      count: DashboardCount?.SUPPLIER?.count
        ? DashboardCount?.SUPPLIER?.count
        : 0,
      pending: DashboardCount?.SUPPLIER?.pending
        ? DashboardCount?.SUPPLIER?.pending
        : null,
      onPress: () => {
        navigate(ROUTES.SUPPLIER, { state: 'pending' });
      },
      disabled: false,
    },
    {
      heading: t('dashboardAdmin.totalTransaction'),
      text: t('dashboardAdmin.totalTransactionText'),
      className: 'blue_card_div',
      count: '$23,000',
      onPress: () => {},
      disabled: true,
    },
    {
      heading: t('dashboardAdmin.newProposals'),
      text: t('dashboardAdmin.newProposalsText'),
      className: 'orange_card_div',
      count: 3,
      onPress: () => {},
      disabled: true,
    },
  ];

  return (
    <Spin spinning={isLoading}>
      <div className="row p-2">
        <div className="col-sm-12 my-2 p-0 col-md-12 col-lg-12">
          <div className="row d-flex py-2">
            {topCard.map((i, index) => (
              <div
                key={index}
                className="col-sm-12 col-md-4 col-lg-3"
                style={{ cursor: 'pointer' }}
              >
                <ManageCard
                  className={i.className}
                  heading={i.heading}
                  count={i.count}
                  text={i.text}
                  pendingCount={i?.pending}
                  onPress={i.onPress}
                  disabled={i.disabled}
                />
              </div>
            ))}
          </div>

          <NavCard items={SupplierItems} heading={t('signUp.supplier')} />
          <NavCard items={BuyersItems} heading={t('signUp.buyer')} />
          <NavCard items={connectItems} heading={t('connect.heading')} />
        </div>
      </div>
    </Spin>
  );
};

export default Dashboard;
