import { combineReducers } from 'redux';
import { addProductReducer } from './addProduct';
import { addUserReducer } from './addUser';
import { adminDashboardReducer } from './adminDashboardCount';
import { appFeatureReducer } from './app';
import { LoginReducer } from './auth';
import { availablePermissionsReducer } from './availablePermissions';
import { broadcastReducer } from './broadcastMsg';
import { buyerReducer } from './buyers';
import { passwordReducer } from './changePassword';
import { chatReducer } from './chatMessages';
import { conversationsReducer } from './conversation';
import { deleteUserReducer } from './deleteUser';
import { featureReducer } from './features';
import { forgetPasswordReducer } from './forgetPassword';
import { getBuyerOrganizationsReducer } from './getBuyerOrganizations';
import { getCategoriesReducer } from './getCategories';
import { locationReducer } from './getLocation';
import { getOrganizationReducer } from './getOrganization';
import { getProductsReducer } from './getProducts';
import { getSubCategoriesReducer } from './getSubCategories';
import { getUserReducer } from './getUser';
import { hideChatReducer } from './hideChat';
import { loggedUserReducer } from './loggedUser';
import { managedUserReducer } from './managedUser';
import { managedUserRoleReducer } from './managedUserRole';
import { organizationReducer } from './organization';
import { userStatusReducer } from './patchUserStatus';
import { postRolesReducer } from './postRoles';
import { ProposalReducer } from './proposal';
import { proposalCountReducer } from './proposlaCount';
import { reportingsReducer } from './reportingsReducer';
import { resetPasswordReducer } from './resetPassword';
import { rolesReducer } from './roles';
import { searchUserReducer } from './searchUser';
import { signupReducer } from './signup';
import { suppliserReducer } from './supplier';
import { updateAccountReducer } from './updateAccount';
import { uploadPictureReducer } from './uploadPicture';
import { userFeaturesReducer } from './userFeatures';
import { userPermissionReducer } from './userPermission';
import { userRoleReducer } from './userRole';
import { verifyTokenReducer } from './verifyToken';
import { viewProductReducer } from './viewProduct';
import { viewProposalReducer } from './viewProposal';
import { wishlistReducer } from './wishlist';

const featuresReducer = combineReducers({
  app: appFeatureReducer,
  login: LoginReducer,
  adminDashboard: adminDashboardReducer,
  supplierList: suppliserReducer,
  buyerList: buyerReducer,
  deleteUser: deleteUserReducer,
  getUser: getUserReducer,
  userStatus: userStatusReducer,
  signup: signupReducer,
  roles: rolesReducer,
  organization: organizationReducer,
  getOrganization: getOrganizationReducer,
  updateAccount: updateAccountReducer,
  uploadPicture: uploadPictureReducer,
  postRoles: postRolesReducer,
  verifyToken: verifyTokenReducer,
  forgetPassword: forgetPasswordReducer,
  resetPassword: resetPasswordReducer,
  addUser: addUserReducer,
  managedUser: managedUserReducer,
  userRole: userRoleReducer,
  managedUserRole: managedUserRoleReducer,
  features: featureReducer,
  userFeatures: userFeaturesReducer,
  userPermission: userPermissionReducer,
  availablePermissions: availablePermissionsReducer,
  searchUser: searchUserReducer,
  reportings: reportingsReducer,
  loggedUser: loggedUserReducer,
  getProducts: getProductsReducer,
  password: passwordReducer,
  getCategories: getCategoriesReducer,
  getSubCategories: getSubCategoriesReducer,
  addProduct: addProductReducer,
  viewProduct: viewProductReducer,
  Proposal: ProposalReducer,
  viewProposal: viewProposalReducer,
  getBuyerOrganizations: getBuyerOrganizationsReducer,
  chat: chatReducer,
  conversations: conversationsReducer,
  broadcast: broadcastReducer,
  hideChat: hideChatReducer,
  proposalCount: proposalCountReducer,
  wishlist: wishlistReducer,
  location: locationReducer,
  /**
   * More feature reducers will be added here
   */
});

export { featuresReducer };
