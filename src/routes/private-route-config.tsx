import { ViewProposal } from 'src/components/view-proposal';
import { PERMISSIONS_SLUG } from 'src/constants/status-types';
import { AddNewProduct } from 'src/pages/add-new-product';
import { AddNewProposal } from 'src/pages/add-new-proposal';
import { Account } from 'src/pages/admin/account';
import { BuyerById } from 'src/pages/admin/buyerById';
import { Buyers } from 'src/pages/admin/buyers';
import DashboardAdmin from 'src/pages/admin/dashboard';
import { Supplier } from 'src/pages/admin/supplier';
import { SupplierById } from 'src/pages/admin/supplier-by-id';
import { ConnectBuyers } from 'src/pages/connect/connect-buyers';
import { ConnectSuppliers } from 'src/pages/connect/connect-suppliers';
import { ConnectMsgCenter } from 'src/pages/connect/msgCenter.tsx';
import { EditProduct } from 'src/pages/edit-product';
import { EditProposal } from 'src/pages/edit-proposal';
import { Product } from 'src/pages/product';
import { ProductDetails } from 'src/pages/product-details';
import ProductWishlist from 'src/pages/product-wishlist';
import { Proposal } from 'src/pages/proposal';
import { Reportings } from 'src/pages/reportings';
import { UserManagementGroup } from 'src/pages/user-management/user-management-group';
import { UserManagementUser } from 'src/pages/user-management/user-management-user';
import { ROLES } from '../constants/roles';
import { Dashboard, Profile } from '../pages';

// TODO:
/*
 * 1. Make title optional
 * 2. Make title multi type support ie: (string, node, react element)
 * 3. Add child route support
 * */

export default [
  {
    component: <DashboardAdmin />,
    path: '/dashboard',
    title: 'Welcome',
    permission: [ROLES.SUPER_ADMIN],
  },
  {
    component: <DashboardAdmin />,
    path: '/',
    title: 'Welcome',
    permission: [ROLES.SUPER_ADMIN],
  },
  {
    component: <Dashboard />,
    path: '/dashboard',
    title: 'Welcome',
    permission: [ROLES.SUPPLIER, ROLES.BUYER],
  },
  {
    component: <Dashboard />,
    path: '/',
    title: 'Welcome',
    permission: [ROLES.SUPPLIER, ROLES.BUYER],
  },
  {
    component: <UserManagementGroup />,
    path: '/user-management/group',
    title: 'User Management',
    permission: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_USERS,
    tab: 'user',
  },
  {
    component: <UserManagementUser />,
    path: '/user-management/user',
    title: 'User Management',
    permission: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_USERS,
    tab: 'user',
  },
  {
    component: <Profile />,
    path: '/profile',
    title: 'Profile',
    permission: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER, ROLES.CUSTOMER],
  },
  {
    component: <Supplier />,
    path: '/supplier',
    title: 'Suppliers',
    permission: [ROLES.SUPER_ADMIN],
  },
  {
    component: <SupplierById />,
    path: '/suppliers/:id',
    title: 'Supplier',
    permission: [ROLES.SUPER_ADMIN, ROLES.BUYER, ROLES.BUYER],
  },
  {
    component: <BuyerById />,
    path: '/buyers/:id',
    title: 'Buyer',
    permission: [ROLES.SUPER_ADMIN, ROLES.SUPPLIER, ROLES.BUYER],
  },
  {
    component: <Buyers />,
    path: '/buyers',
    title: 'Buyers',
    permission: [ROLES.SUPER_ADMIN],
  },
  {
    component: <Account />,
    path: '/account',
    title: 'Account Settings',
    permission: [ROLES.SUPER_ADMIN, ROLES.SUPPLIER, ROLES.BUYER],
    tab: 'account',
  },

  {
    component: <Product />,
    path: '/product',
    title: 'Product',
    permission: [ROLES.SUPPLIER, ROLES.ADMIN, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_PRODUCT,
  },
  {
    component: <EditProduct />,
    path: 'product/:id/edit',
    title: 'Product',
    permission: [ROLES.SUPPLIER],
    role: PERMISSIONS_SLUG.UPDATE_PRODUCT_BY_ID,
    tab: 'editProduct',
  },
  {
    component: <AddNewProduct />,
    path: '/product/add-new-product',
    title: 'Product',
    permission: [ROLES.SUPPLIER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.CREATE_PRODUCT,
    tab: 'addProduct',
  },
  {
    component: <ProductDetails />,
    path: '/product/:id',
    title: 'Product',
    permission: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_PRODUCT_BY_ID,
  },
  {
    component: <Proposal />,
    path: '/proposal',
    title: 'nuPropose',
    permission: [ROLES.BUYER, ROLES.SUPPLIER],
    role: PERMISSIONS_SLUG.READ_PROPOSALS,
    tab: 'proposal',
  },
  {
    component: <AddNewProposal />,
    path: '/proposal/add-new-proposal',
    title: 'nuPROPOSE',
    permission: [ROLES.SUPPLIER, ROLES.BUYER],
    role: PERMISSIONS_SLUG.CREATE_PROPOSALS,
    tab: 'procurePROPOSEAdd',
  },
  {
    component: <EditProposal />,
    path: '/proposal/edit-proposal/:id',
    title: 'nuPROPOSE',
    permission: [ROLES.SUPPLIER, ROLES.BUYER],
    role: PERMISSIONS_SLUG.UPDATE_PROPOSALS_BY_ID,
    tab: 'procurePROPOSEEdit',
  },
  {
    component: <ViewProposal />,
    path: '/proposal/:id',
    title: 'nuPROPOSE',
    permission: [ROLES.SUPPLIER, ROLES.BUYER],
    role: PERMISSIONS_SLUG.READ_PROPOSALS_BY_ID,
    tab: 'procurePROPOSEView',
  },
  {
    component: <ConnectBuyers />,
    path: '/connect/buyers',
    title: 'nuConnect',
    permission: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_CONNECT,
    tab: 'connect',
  },
  {
    component: <ConnectSuppliers />,
    path: '/connect/suppliers',
    title: 'nuConnect',
    permission: [ROLES.BUYER, ROLES.SUPER_ADMIN],
    role: PERMISSIONS_SLUG.READ_CONNECT,
    tab: 'connect',
  },
  {
    component: <ConnectMsgCenter />,
    path: '/connect/message-center',
    title: 'nuConnect',
    permission: [ROLES.SUPPLIER, ROLES.BUYER, ROLES.SUPER_ADMIN],
    tab: 'connect',
  },
  {
    component: <Reportings />,
    path: '/reportings',
    title: 'Reportings',
    permission: [ROLES.SUPER_ADMIN],
    tab: 'reports',
  },
  {
    component: <ProductWishlist />,
    path: '/product-library',
    title: 'Product Library',
    permission: [ROLES.BUYER],
  },
];
