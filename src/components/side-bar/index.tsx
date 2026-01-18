import {
  FileSearchOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { Layout, Menu, MenuProps, Spin, Typography } from 'antd';
import { Content } from 'antd/es/layout/layout';
import Sider from 'antd/es/layout/Sider';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import {
  AdminManagement,
  Customers,
  HeartFilled,
  HomeSvg,
  Invoice,
  Jobs,
  ProcureConnect,
  Product,
  Profile,
  RightArrow,
  UserGroup,
} from 'src/assets/svg';
import { PAGINATION, validatePermission } from 'src/constants/constants';
import { limit } from 'src/constants/endpoints';
import { ROLES } from 'src/constants/roles';
import { PERMISSIONS_SLUG, PROPOSALFILTER } from 'src/constants/status-types';
import { conversationsData } from 'src/store/selectors/features/conversations';
import { getLoggedUserData } from 'src/store/selectors/features/loggedUser';
import {
  getLoginData,
  getLoginLoading,
} from 'src/store/selectors/features/login';
import { getProposalCountData } from 'src/store/selectors/features/proposalCount';
import RequestAppAction from 'src/store/slices/appActions';
import {
  setConversationId,
  setSocketResponse,
} from 'src/store/slices/features/conversation';
import Colors from 'src/themes/colors';
import { DisplayNotification } from '../notification/notification';
import TableButtons from '../table-button';
import styles from './sideBar.module.scss';
import { ROUTES } from './types';
const { Text, Title } = Typography;

interface sideBarProps {
  children?: ReactNode;
  title?: string;
  tab?: string;
  path?: string;
}

let locationPathName: any;

const SideBar = ({ children, title, tab, path }: sideBarProps) => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector(getLoginData);
  const user: any = useSelector(getLoggedUserData);
  const isLoading = useSelector(getLoginLoading);
  const [selectedPath, setSelectedPath] = useState<string[]>(['0']);
  const conversations: any = useSelector(conversationsData);
  const userPermissions: any = useSelector(getLoggedUserData);
  const [collapsed, setCollapsed] = useState(false);
  const proposalData: any = useSelector(getProposalCountData);
  const [tabButtons, setTabButtons] = useState<any>([]);
  const [currentTab, setCurrentTab] = useState('');
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const conversation: any = useSelector(conversationsData);

  useEffect(() => {
    const meta: {
      page: number;
      limit?: number;
      status?: PROPOSALFILTER;
    } = {
      page: 1,
      limit: limit,
      status: PROPOSALFILTER.ACTIVE,
    };

    dispatch(
      RequestAppAction.fetchProposalCount({
        id: isLoggedIn?.id,
        meta: meta,
      })
    );
    dispatch(RequestAppAction.fetchGetUser({ id: isLoggedIn?.id }));
  }, []);

  const sideBarAdminIcons = [
    {
      name: t('dashboardAdmin.dashboard'),
      icon: (color: string) => <HomeSvg fill={color} />,
      role: [ROLES.SUPER_ADMIN, ROLES.SUPPLIER, ROLES.BUYER],
      path: ROUTES.DASHBOARD,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.suppliers'),
      icon: (color: string) => <Customers fill={color} />,
      role: [ROLES.SUPER_ADMIN],
      path: ROUTES.SUPPLIER,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.buyers'),
      icon: (color: string) => <AdminManagement fill={color} />,
      role: [ROLES.SUPER_ADMIN],
      path: ROUTES.BUYER,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.invoice'),
      icon: (color: string) => <Invoice fill={color} />,
      role: [],
      path: ROUTES.INVOICE,
      visibility: true,
    },
    {
      name: t('connect.heading'),
      icon: (color: string) => (
        <div style={{ position: 'relative' }}>
          <ProcureConnect fill={color} />
          {conversations?.meta?.totalMessageCount > 0 &&
            validatePermission(
              userPermissions?.role,
              PERMISSIONS_SLUG.READ_CONNECT,
              userPermissions?.createdBy
            ) ? (
            <div
              className={`d-flex align-items-center justify-content-center ${collapsed
                  ? styles.notification_div_collapsed
                  : styles.notification_div
                }`}
            />
          ) : (
            <></>
          )}
        </div>
      ),
      role: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      path:
        user?.type === ROLES.SUPPLIER
          ? ROUTES.CONNECTBUYERS
          : ROUTES.CONNECTSUPPLIERS,
      permission: PERMISSIONS_SLUG.READ_CONNECT,
      visibility: true,
    },
    {
      name: t('proposal.heading'),
      icon: (color: string) => (
        <div style={{ position: 'relative' }}>
          <Jobs fill={color} />
          {proposalData?.meta?.totalItems > 0 &&
            isLoggedIn?.type === ROLES.BUYER &&
            validatePermission(
              userPermissions?.role,
              PERMISSIONS_SLUG.READ_PROPOSALS,
              userPermissions?.createdBy
            ) ? (
            <div
              className={`d-flex align-items-center justify-content-center ${collapsed
                  ? styles.notification_div_collapsed
                  : styles.notification_div
                }`}
            />
          ) : (
            <></>
          )}
        </div>
      ),
      role: [ROLES.BUYER, ROLES.SUPPLIER],
      path: ROUTES.PROPOSAL,
      permission: PERMISSIONS_SLUG.READ_PROPOSALS,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.product'),
      icon: (color: string) => <Product fill={color} />,
      role: [ROLES.SUPPLIER],
      path: ROUTES.PRODUCT,
      permission: PERMISSIONS_SLUG.READ_PRODUCT,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.library'),
      icon: (color: string) => <HeartFilled fill={color} />,
      role: [ROLES.BUYER],
      path: ROUTES.PRODUCTWISHLIST,
      visibility: true,
    },
    {
      name: t('dashboardAdmin.userManagement'),
      icon: (color: string) => <UserGroup fill={color} />,
      role: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      path: ROUTES.USERMANAGEMENT,
      permission: PERMISSIONS_SLUG.READ_USERS,
      visibility: user?.createdBy ? false : true,
    },
    {
      name: t('dashboardAdmin.reports'),
      icon: (color: string) => (
        <FileSearchOutlined style={{ color: color, fontSize: '1.1rem' }} />
      ),
      role: [ROLES.SUPER_ADMIN],
      path: ROUTES.REPORTINGS,
      visibility: true,
    },
  ];

  function getAllowedRoutes(roles: any) {
    return sideBarAdminIcons.filter((i) => {
      if (i.role.includes(roles) && i?.visibility) {
        return i;
      }
    });
  }

  let allowedRoutes = [];

  allowedRoutes = getAllowedRoutes(isLoggedIn?.type);

  const location = useLocation();
  const pathSnippets = location.pathname.split('/').filter((i) => i);

  const PathCheck = (name: string) => {
    if (pathSnippets[0] === name?.replace('/', '')) {
      return true;
    }
    return false;
  };

  locationPathName = location?.pathname;
  useEffect(() => {
    const socket = io(`${process.env.REACT_APP_BASE_SERVER}events`, {
      transports: ['websocket'],
    });

    socket.on('newMessage', (response) => {
      if (locationPathName === ROUTES.MESSAGECENTER) {
        dispatch(setSocketResponse(response));
      } else {
        const query = {
          page: 1,
          limit: limit,
        };
        dispatch(
          RequestAppAction.fetchConversation({
            id: isLoggedIn?.id,
            query: query,
          })
        );
      }
    });

    return () => {
      dispatch(setSocketResponse(null));
      socket.off();
    };
  }, []);

  const currentPath = () => {
    const currentPath = location.pathname;

    if (currentPath === ROUTES.DASHBOARDEMPTY) {
      return ROUTES.DASHBOARD.split('/')[1];
    } else {
      return currentPath.startsWith('/')
        ? currentPath.split('/')[1]
        : currentPath.split('/')[0];
    }
  };

  const items: MenuProps['items'] = allowedRoutes.map(
    ({ icon, name, path, permission }, index) => {
      const splitPath = path.startsWith('/')
        ? path.split('/')[1]
        : path.split('/')[0];
      return {
        key: `${index}`,

        icon:
          permission &&
            !validatePermission(
              userPermissions?.role,
              permission,
              userPermissions?.createdBy
            )
            ? icon(Colors.disabledGrey)
            : splitPath === currentPath()
              ? icon(Colors.white)
              : icon(Colors.black),

        label: name,
        onClick: (e) => {
          if (permission) {
            if (
              validatePermission(
                userPermissions?.role,
                permission,
                userPermissions?.createdBy
              )
            ) {
              setSelectedPath([e.key]);
              navigate(path);
            }
          } else {
            setSelectedPath([e.key]);
            navigate(path);
          }
        },
        style: {
          color: splitPath === currentPath() ? Colors.white : Colors.textColor,
          fontSize: '0.8rem',
          lineHeight: '3rem',
          fontWeight: 500,
          fontFamily: 'Poppins',
          background:
            splitPath === currentPath() ? Colors.primaryGradient : Colors.white,
          },
      };
    }
  );

  const endItemsRoutes = [
    {
      name: t('accounts.heading'),
      icon: (color: string) => <Profile fill={color} />,
      path: ROUTES.ACCOUNT,
    },
  ];
  const itemsEnd: MenuProps['items'] = endItemsRoutes.map(
    ({ icon, name, path }, index) => {
      const currentPath = location.pathname;

      return {
        key: `${index}`,

        icon: icon(PathCheck(ROUTES.ACCOUNT) ? Colors.white : Colors.black),

        label: name,
        onClick: (e) => {
          setSelectedPath([e.key]);
          navigate(path);
        },
        style: {
          color: currentPath === path ? Colors.white : Colors.textColor,
          fontSize: '0.8rem',
          lineHeight: '3rem',
          fontWeight: 500,
          fontFamily: 'Poppins',
          background: currentPath === path ? Colors.primaryGradient : Colors.white,
        },
      };
    }
  );

  const customTabButtons = [
    {
      title: t('tabButtons.suppliers'),
      tab: 'connect',
      onPress: () => {
        navigate(ROUTES.CONNECTSUPPLIERS);
      },
      route: ROUTES.CONNECTSUPPLIERS,
      user: [ROLES.BUYER, ROLES.SUPER_ADMIN],
    },
    {
      title: t('tabButtons.buyers'),
      tab: 'connect',
      onPress: () => {
        navigate(ROUTES.CONNECTBUYERS);
      },
      route: ROUTES.CONNECTBUYERS,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    },
    {
      title: t('tabButtons.msgCenter'),
      onPress: () => {
        dispatch(
          RequestAppAction.fetchConversation({
            id: user?.id,
            query: PAGINATION,
            cbSuccess: (res: {
              data: {
                items: Array<{
                  id: string;
                  user: Array<{ id: string }>;
                }>;
              };
            }) => {
              dispatch(
                setConversationId({
                  conversationId: res?.data?.items[0],
                })
              );
              setTimeout(() => {
                navigate(ROUTES.MESSAGECENTER);
              }, 100);
            },
            cbFailure: (e: string) => {
              DisplayNotification({
                message: e,
                type: 'error',
              });
            },
          })
        );
      },
      route: ROUTES.MESSAGECENTER,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'connect',
    },
    {
      title: t('tabButtons.proposal'),
      onPress: () => {
        navigate(ROUTES.PROPOSAL);
      },
      route: ROUTES.PROPOSAL,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'proposal',
    },
    {
      title: t('tabButtons.userGroups'),
      onPress: () => {
        navigate(ROUTES.USERMANAGEMENT);
      },
      route: ROUTES.USERMANAGEMENT,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'user',
    },
    {
      title: t('tabButtons.users'),
      onPress: () => {
        navigate(ROUTES.USER);
      },
      route: ROUTES.USER,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'user',
    },
    {
      title: t('tabButtons.personal'),
      onPress: () => {
        navigate(ROUTES.ACCOUNT);
      },
      route: ROUTES.ACCOUNT,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'account',
    },
    {
      title: t('tabButtons.viewProposal'),
      onPress: () => { },
      route: ROUTES.VIEWPROPOSAL,
      user: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
      tab: 'procurePROPOSEView',
    },
    {
      title: t('tabButtons.editProposal'),
      onPress: () => { },
      route: ROUTES.EDITPROPOSAL,
      user: [ROLES.SUPPLIER],
      tab: 'procurePROPOSEEdit',
    },
    {
      title: t('tabButtons.addProposal'),
      onPress: () => { },
      route: ROUTES.ADDPROPOSAL,
      user: [ROLES.SUPPLIER],
      tab: 'procurePROPOSEAdd',
    },
    {
      title: t('tabButtons.addProduct'),
      onPress: () => { },
      route: ROUTES.ADDPRODUCT,
      user: [ROLES.SUPPLIER],
      tab: 'addProduct',
    },
    {
      title: t('tabButtons.reportings'),
      onPress: () => { },
      route: ROUTES.REPORTINGS,
      user: [ROLES.SUPER_ADMIN],
      tab: 'reports',
    },
    {
      title: t('tabButtons.editProduct'),
      onPress: () => { },
      route: ROUTES.EDITPRODUCT,
      user: [ROLES.SUPPLIER],
      tab: 'editProduct',
    },
  ];

  useEffect(() => {
    if (tab) {
      if (tab === 'editProduct') {
        setCurrentTab('Edit Product');
        setTabButtons([
          {
            title: 'Edit Product',
            onPress: () => { },
            route: ROUTES.EDITPRODUCT,
            user: [ROLES.SUPPLIER],
            tab: 'editProduct',
          },
        ]);
      } else {
        const arr = customTabButtons?.filter(
          (i) => i.tab === tab && i.user.includes(user.type)
        );
        setTabButtons(arr);
        const curr = customTabButtons.filter((i) => i.route === path);
        setCurrentTab(curr[0]?.title);
      }
    } else {
      setCurrentTab('');
      setTabButtons([]);
    }
  }, [location.pathname, user]);

  return (
    <Spin spinning={isLoading}>
      <Layout className="min-vh-100">
        <Layout>
          <Sider
            trigger={
              <Title level={5} style={{ padding: 0, margin: 0 }}>
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}{' '}
              </Title>
            }
            collapsible
            collapsed={collapsed}
            theme="light"
            onCollapse={(value) => setCollapsed(value)}
            width={'12.93rem'}
            className={styles.custom_sider}
          >
            <div className={styles.sider_content}>
              <Menu
                mode="inline"
                selectable
                selectedKeys={selectedPath}
                items={items}
              />

              <Menu
                mode="inline"
                selectable
                selectedKeys={selectedPath}
                items={itemsEnd}
                className={styles.items_end}
              />
            </div>
          </Sider>
          <Layout>
            <Content className="overflow-initial min-vh-100">
              <div className="overflow-auto  hw-100">
                <div className="h-100 ">
                  <div className="d-flex justify-content-start align-items-center mt-3 gap-2 ms-3">
                    <div>
                      <Text
                        className={
                          title === t('dashboardAdmin.welcome')
                            ? styles.heading_dashboard
                            : styles.heading
                        }
                      >
                        {title}
                      </Text>
                    </div>
                    {tabButtons?.length > 0 ? (
                      <>
                        <div>
                          <RightArrow />
                        </div>
                        <div className="d-flex">
                          <TableButtons
                            data={tabButtons}
                            notificationNumber={
                              conversation?.meta?.totalMessageCount
                            }
                            notificationTab={t('connect.msgCenter')}
                            currentTab={currentTab}
                          />
                        </div>
                      </>
                    ) : (
                      <></>
                    )}
                  </div>
                  <div className="m-3">{children}</div>
                </div>
              </div>
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </Spin>
  );
};

export default SideBar;
