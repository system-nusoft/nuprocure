import { PROPOSALFILTER } from 'src/constants/status-types';
import { usersSearchObject } from 'src/constants/types';
import { requestTypes } from '../types';

class RequestAppAction {
  static fetchDashboardCount(payload: any) {
    return {
      type: requestTypes.ADMIN_DASHBOARD_COUNT,
      payload,
    };
  }
  static fetchSupplierData(payload: {
    data: { status?: string; page: number } | usersSearchObject;
    cbSuccess?: () => void;
    sdi?: string;
    service?: string;
    cbFailure?: (message: string) => void;
  }) {
    return {
      type: requestTypes.SUPPLIER_REQUEST,
      payload,
    };
  }
  static fetchBuyerData(payload: {
    data: { status?: string; page?: number; search?: string };
    cbSuccess?: () => void;
    cbFailure?: (message: string) => void;
  }) {
    return {
      type: requestTypes.BUYER_REQUEST,
      payload,
    };
  }
  static putDeleteRow(payload?: any) {
    return {
      type: requestTypes.DELETE_ROW_REQUEST,
      payload,
    };
  }
  static fetchGetUser(payload?: any) {
    return {
      type: requestTypes.GET_USER_REQUEST,
      payload,
    };
  }
  static patchUserStatus(payload?: any) {
    return {
      type: requestTypes.PATCH_STATUS_REQUEST,
      payload,
    };
  }
  static fetchRoles(payload?: any) {
    return {
      type: requestTypes.GET_ROLES_REQUEST,
      payload,
    };
  }
  static postOrganization(payload?: any) {
    return {
      type: requestTypes.POST_ORGANIZATION_REQUEST,
      payload,
    };
  }
  static getOrganization(payload?: any) {
    return {
      type: requestTypes.GET_ORGANIZATION_REQUEST,
      payload,
    };
  }
  static updateUserAccount(payload?: any) {
    return {
      type: requestTypes.PUT_UPDATE_ACCOUNT_REQUEST,
      payload,
    };
  }
  static uploadPicture(payload?: any) {
    return {
      type: requestTypes.POST_UPLOAD_PICTURE_REQUEST,
      payload,
    };
  }
  static postRoles(payload?: any) {
    return {
      type: requestTypes.POST_ROLES_REQUEST,
      payload,
    };
  }
  static verifyToken(payload?: any) {
    return {
      type: requestTypes.POST_VERIFY_TOKEN,
      payload,
    };
  }
  static forgetPassword(payload?: any) {
    return {
      type: requestTypes.POST_FORGET_PASSWORD,
      payload,
    };
  }
  static resetPassword(payload?: any) {
    return {
      type: requestTypes.POST_RESET_PASSWORD,
      payload,
    };
  }
  static fetchAddUser(payload?: any) {
    return {
      type: requestTypes.POST_ADD_USER,
      payload,
    };
  }
  static fetchManagedUser(payload?: any) {
    return {
      type: requestTypes.GET_MANAGED_USER,
      payload,
    };
  }
  static postManagedUserRole(payload?: any) {
    return {
      type: requestTypes.POST_USER_ROLE,
      payload,
    };
  }
  static getManagedUserRole(payload?: any) {
    return {
      type: requestTypes.GET_MANAGED_USER_ROLES,
      payload,
    };
  }
  static fetchFeatures(payload?: any) {
    return {
      type: requestTypes.GET_FEATURES,
      payload,
    };
  }
  static postFeatures(payload?: any) {
    return {
      type: requestTypes.POST_USER_FEATURES,
      payload,
    };
  }
  static fetchUserFeatures(payload?: any) {
    return {
      type: requestTypes.GET_USER_FEATURES,
      payload,
    };
  }
  static fetchDeleteRole(payload?: any) {
    return {
      type: requestTypes.DELETE_ROLE_REQUEST,
      payload,
    };
  }
  static fetchAvailablePermissions(payload?: any) {
    return {
      type: requestTypes.GET_AVAILABLE_PERMISSIONS,
      payload,
    };
  }
  static deleteUser(payload?: any) {
    return {
      type: requestTypes.DELETE_USER_REQUEST,
      payload,
    };
  }
  static editManagedUser(payload?: any) {
    return {
      type: requestTypes.PUT_MANAGED_USER,
      payload,
    };
  }
  static searchUser(payload?: any) {
    return {
      type: requestTypes.SEARCH_USERS,
      payload,
    };
  }
  static sendInvite(payload?: any) {
    return {
      type: requestTypes.SEND_INVITE_REQUEST,
      payload,
    };
  }
  static fetchReportings(payload?: any) {
    return {
      type: requestTypes.FETCH_REPORTINGS_REQUEST,
      payload,
    };
  }
  static fetchLoggedUser(payload?: any) {
    return {
      type: requestTypes.LOGGED_USER_REQUEST,
      payload,
    };
  }
  static postChangePassword(payload?: any) {
    return {
      type: requestTypes.POST_CHANGE_PASSWORD,
      payload,
    };
  }
  static getProducts(payload?: any) {
    return {
      type: requestTypes.GET_PRODUCTS,
      payload,
    };
  }
  static getCategories(payload?: any) {
    return {
      type: requestTypes.GET_CATEGORIES,
      payload,
    };
  }
  static getSubCategories(payload?: any) {
    return {
      type: requestTypes.GET_SUB_CATEGORIES,
      payload,
    };
  }
  static addProduct(payload?: any) {
    return {
      type: requestTypes.POST_PRODUCT,
      payload,
    };
  }
  static editProduct(payload?: any) {
    return {
      type: requestTypes.PUT_PRODUCT,
      payload,
    };
  }
  static deleteProduct(payload?: any) {
    return {
      type: requestTypes.DELETE_PRODUCT,
      payload,
    };
  }
  static viewProduct(payload?: any) {
    return {
      type: requestTypes.VIEW_PRODUCT,
      payload,
    };
  }
  static getProductsListing(payload?: any) {
    return {
      type: requestTypes.SEARCH_PRODUCT_LISTING,
      payload,
    };
  }
  static getProposalListing(payload?: any) {
    return {
      type: requestTypes.PROPOSAL_LISTING_REQUEST,
      payload,
    };
  }
  static postProposalData(payload?: any) {
    return {
      type: requestTypes.POST_PROPOSAL_REQUEST,
      payload,
    };
  }
  static deleteProposal(payload?: any) {
    return {
      type: requestTypes.DELETE_PROPOSAL_REQUEST,
      payload,
    };
  }
  static viewProposal(payload?: any) {
    return {
      type: requestTypes.VIEW_PROPOSAL,
      payload,
    };
  }
  static getBuyerOrganizations(payload?: any) {
    return {
      type: requestTypes.GET_BUYER_ORGANIZATIONS,
      payload,
    };
  }
  static proposalStatus(payload?: any) {
    return {
      type: requestTypes.PROPOSAL_STATUS_REQUEST,
      payload,
    };
  }
  static fetchChatMessages(payload?: any) {
    return {
      type: requestTypes.FETCH_CHAT_REQUEST,
      payload,
    };
  }
  static sendMessageRequuest(payload?: any) {
    return {
      type: requestTypes.SEND_CHAT_MESSAGE_REQUEST,
      payload,
    };
  }
  static fetchConversation(payload?: any) {
    return {
      type: requestTypes.FETCH_CONVERSATIONS_REQUEST,
      payload,
    };
  }
  static postConversation(payload?: any) {
    return {
      type: requestTypes.POST_CONVERSATIONS_REQUEST,
      payload,
    };
  }
  static putProposal(payload?: any) {
    return {
      type: requestTypes.PUT_PROPOSAL_REQUEST,
      payload,
    };
  }
  static fetchBroadcast(payload?: {
    content: string;
    participants: string[];
    id: string;
    cbSuccess: () => void;
    cbFailure: (e: string) => void;
  }) {
    return {
      type: requestTypes.BROADCAST_REQUEST,
      payload,
    };
  }
  static hideChatRequest(payload?: {
    data: { isHidden: boolean };
    conversationId: string | number;
    id: string | number;
    cbSuccess?: () => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.HIDE_CHAT_REQUEST,
      payload,
    };
  }
  static fetchProposalCount(payload?: {
    id: string | number;
    meta: {
      page: number;
      limit?: number | undefined;
      status?: PROPOSALFILTER | undefined;
    };
    cbSuccess?: () => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.PROPOSAL_COUNT_REQUEST,
      payload,
    };
  }
  static fetchWishlist(payload?: {
    userId: string;
    meta?: { selected?: boolean; category?: string } | null;
    cbSuccess?: (data?: any) => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.WISHLIST_GET_REQUEST,
      payload,
    };
  }
  static postWishlist(payload?: {
    userId: string;
    subCategory: string;
    cbSuccess?: () => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.WISHLIST_POST_REQUEST,
      payload,
    };
  }
  static deleteWishlist(payload?: {
    userId: string;
    subCategory: string;
    cbSuccess?: () => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.WISHLIST_DELETE_REQUEST,
      payload,
    };
  }
  static getLocation(payload?: {
    userId: string;
    cbSuccess?: () => void;
    cbFailure?: (e: string) => void;
  }) {
    return {
      type: requestTypes.GET_LOCATION_REQUEST,
      payload,
    };
  }
}

export default RequestAppAction;
