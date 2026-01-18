import { all } from 'redux-saga/effects';
import { watchAddProduct } from './addProduct';
import { watchAddUser } from './addUser';
import { watchAdminDashboardCount } from './adminDashboardCount';
import { appSagas } from './app';
import { watchLogin } from './Auth';
import { watchAvailablePermissions } from './availablePermissions';
import { watchBuyerList } from './buyerList';
import { watchPostPassword } from './changePassword';
import { watchDeleteManagedUser } from './deleteManagedUser';
import { watchDeleteProduct } from './deleteProduct';
import { watchDeleteProposal } from './deleteProposal';
import { watchPostDeleteRoles } from './deleteRole';
import { watchDeleteUser } from './deleteUser';
import { watchDeleteWishList } from './deleteWishlist';
import { watchGetFeatures } from './feature';
import { watchBroadcastMsg } from './fetchBroadcast';
import { watchfetchChatSaga } from './fetchChatMessages';
import { watchConversations } from './fetchConversations';
import { watchProposal } from './fetchProposal';
import { watchForgetPassword } from './forgetPassword';
import { watchGetBuyerOrganizations } from './getBuyerOrganiaztions';
import { watchGetCategories } from './getCategories';
import { watchGetLocation } from './getLocationSaga';
import { watchGetOrganization } from './getOrganization';
import { watchGetProductsListing } from './getProductListing';
import { watchGetProducts } from './getProducts';
import { watchGetSubCategories } from './getSubCategories';
import { watchGetUser } from './getUser';
import { watchGetWishList } from './getWishtlistSaga';
import { watchHideChatRequest } from './hideChatSaga';
import { watchLoggedInUser } from './loggedInuserSaga';
import { watchLogout } from './logout';
import { watchManagedUser } from './managedUser';
import { watchManagedUserRoles } from './managedUserRole';
import { watchPostOrganization } from './organization';
import { watchPatchUserStatus } from './patchUserStatus';
import { watchPostConversations } from './postConversations';
import { watchPostProposal } from './postProposal';
import { watchPostRoles } from './postRoles';
import { watchPostWishList } from './postWishlist';
import { watchProposalCount } from './proposalCountSaga';
import { watchPatchProposalStatus } from './ProposalStauts';
import { watchPutManagedUser } from './putManagedUser';
import { watchPutProduct } from './putProduct';
import { watchPutProposal } from './putProposalSaga';
import { watchReportings } from './reportings';
import { watchResetPassword } from './resetPassword';
import { watchRoles } from './roles';
import { watchSearchUser } from './searchUser';
import { watchSendInvite } from './sendInviteSaga';
import { watchSendMessage } from './sendMessage';
import { watchSignup } from './signup';
import { watchSupplierList } from './supplierLIst';
import { watchUpdateAccount } from './updateAccount';
import { watchUploadPicture } from './uploadPicture';
import { watchPostUserFeatures } from './userFeatures';
import { watchUserPermission } from './userPermission';
import { watchUserRoles } from './userRole';
import { watchVerifyToken } from './verifyToken';
import { watchviewProduct } from './viewProduct';
import { watchViewProposal } from './viewProposal';

export default function* rootSaga() {
  yield all([
    ...appSagas,
    watchLogin(),
    watchAdminDashboardCount(),
    watchSupplierList(),
    watchBuyerList(),
    watchDeleteUser(),
    watchGetUser(),
    watchLogout(),
    watchPatchUserStatus(),
    watchSignup(),
    watchRoles(),
    watchPostOrganization(),
    watchGetOrganization(),
    watchUpdateAccount(),
    watchUploadPicture(),
    watchPostRoles(),
    watchVerifyToken(),
    watchForgetPassword(),
    watchResetPassword(),
    watchAddUser(),
    watchManagedUser(),
    watchUserRoles(),
    watchManagedUserRoles(),
    watchGetFeatures(),
    watchPostUserFeatures(),
    watchUserPermission(),
    watchPostDeleteRoles(),
    watchAvailablePermissions(),
    watchDeleteManagedUser(),
    watchPutManagedUser(),
    watchSearchUser(),
    watchSendInvite(),
    watchReportings(),
    watchLoggedInUser(),
    watchGetProducts(),
    watchPostPassword(),
    watchGetCategories(),
    watchGetSubCategories(),
    watchAddProduct(),
    watchDeleteProduct(),
    watchviewProduct(),
    watchGetProductsListing(),
    watchProposal(),
    watchPostProposal(),
    watchDeleteProposal(),
    watchViewProposal(),
    watchGetBuyerOrganizations(),
    watchPatchProposalStatus(),
    watchConversations(),
    watchSendMessage(),
    watchfetchChatSaga(),
    watchPostConversations(),
    watchPutProduct(),
    watchPutProposal(),
    watchBroadcastMsg(),
    watchHideChatRequest(),
    watchProposalCount(),
    watchGetWishList(),
    watchPostWishList(),
    watchDeleteWishList(),
    watchGetLocation(),
  ]);
}
