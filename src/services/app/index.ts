import ENDPOINTS, { limit } from 'src/constants/endpoints';
import { RESPONSE_TYPES } from '../../constants/response-types';
import { HttpService } from '../http';
import { prepareErrorResponse, prepareResponseObject } from '../http/response';

export class AppService extends HttpService {
  fetchAppData = async (baseAuthUrl: string): Promise<any> => {
    try {
      // Example of an API call to fetch the app-data
      // This would be consumed in an async action
      const apiResponse = await this.post(`${baseAuthUrl}app`, undefined);

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getDashboardCount = async (baseUrl: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.DASHBOARDCOUNT);

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getSupplierList = async (
    baseUrl: string,
    data: any,
    sdi: string,
    service: string
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(data).toString();
      const apiResponse = await this.get(
        baseUrl +
          ENDPOINTS.SUPPLIERLIST(
            queryString +
              `${sdi ? `&${sdi}` : ''}` +
              `${service ? `&${service}` : ''}`
          )
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getBuyerList = async (baseUrl: string, data: any): Promise<any> => {
    try {
      const queryString = new URLSearchParams(data).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.BUYERLIST(queryString)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  putDeleteUser = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.delete(baseUrl + ENDPOINTS.DELETEUSER(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  fetchGetUser = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.GETUSER(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  patchUserStatus = async (
    baseUrl: string,
    id: string,
    status: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.patch(
        baseUrl + ENDPOINTS.UPDATESTATUS(id),
        status
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  fetchRoles = async (baseUrl: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.ROLES);

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postOrganization = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.ONBOARDING(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getOrganization = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.ONBOARDING(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  updateUserAccount = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.UPDATEACCOUNT(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  uploadPicture = async (baseUrl: string, data: any): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.UPLOADPICTURE,
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postRoles = async (baseUrl: string, data: any): Promise<any> => {
    try {
      const apiResponse = await this.post(baseUrl + ENDPOINTS.ROLES, data);

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postVerifyToken = async (
    baseUrl: string,
    userId: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.VERIFYTOKEN(userId),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  forgetPassword = async (baseUrl: string, data: any): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.FORGETPASSWORD,
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  resetPassword = async (
    baseUrl: string,
    userId: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.RESETPASSWORD(userId),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  addUser = async (baseUrl: string, id: string, data: any): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.MANAGEDUSER(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getManagedUser = async (
    baseUrl: string,
    id: string,
    page: string | number
  ): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl +
          ENDPOINTS.MANAGEDUSER(id) +
          (page && `?page=${page}`) +
          `&limit=${limit}`
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postUserRole = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.USERROLE(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getManagedUserRole = async (
    baseUrl: string,
    id: string,
    meta: any
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();

      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.USERROLE(id, queryString)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getFeatures = async (baseUrl: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.FEATURES);

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postFeatures = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.PERMISSIONS(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getUserPermission = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.PERMISSIONS(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  deleteRole = async (baseUrl: string, id: any): Promise<any> => {
    try {
      const apiResponse = await this.delete(baseUrl + ENDPOINTS.ROLEID(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  availablePermissions = async (baseUrl: string): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.AVAILABLEPERMISSIONS
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  deleteManagedUser = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.delete(baseUrl + ENDPOINTS.GETUSER(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  putManagedUser = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.MANAGEDUSER(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  fetchSearchUser = async (
    baseUrl: string,
    meta: any,
    sdi?: string
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.SEARCHUSER(queryString + `${sdi ? `&${sdi}` : ''}`)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  sendInviteRequest = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.SENDINVITE(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  reportings = async (baseUrl: string, meta: any): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.REPORTINGS(queryString)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  fetchChangePassword = async (baseUrl: string, data: any): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.CHANGEPASSWORD,
        data
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  getProducts = async (
    baseUrl: string,
    data: any,
    id: string
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(data).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETPRODUCTS(id, queryString)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  getCategories = async (baseUrl: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.GETCATEGORIES);
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  getSubCategories = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETSUBCATEGORIES(id)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  addProduct = async (baseUrl: string, data: any, id: string): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.ADDPRODUCT(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  putProduct = async (baseUrl: string, data: any, id: string): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.PUTPRODUCT(id),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  deleteProduct = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.delete(
        baseUrl + ENDPOINTS.DELETEPRODUCT(id)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  viewProduct = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.get(baseUrl + ENDPOINTS.VIEWPRODUCT(id));

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getProductListing = async (
    baseUrl: string,
    id: string,
    searcherach: string
  ): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETPRODUCTSLISTING(id, searcherach)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getProposalListing = async (
    baseUrl: string,
    id: string,
    meta: any
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETPROPOSALISTING(id, queryString)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postProposal = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.POSTPROPOSALS(id),
        data
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  deleteProposal = async (baseUrl: string, id: string): Promise<any> => {
    try {
      const apiResponse = await this.delete(
        baseUrl + ENDPOINTS.DELETEPROPOSALS(id)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  viewProposal = async (
    baseUrl: string,
    id: string,
    userId: string
  ): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.VIEWPROPOSAL(id, userId)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getBuyerOrganizations = async (baseUrl: string, meta: any): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETBUYERORGANIZATIONS(queryString)
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  patchProposalStatus = async (
    baseUrl: string,
    id: string,
    status: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.patch(
        baseUrl + ENDPOINTS.PATCHPROPOSALSTATUS(id),
        status
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  fetchConversations = async (
    baseUrl: string,
    id: string,
    meta: { limit: string; page: string } | undefined
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.CONVERSATIONS(id, queryString)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postConversations = async (
    baseUrl: string,
    id: { participants: string[] },
    userId: string
  ): Promise<any> => {
    try {
      // post call if conversation does not exists it will create and return else wise will return id
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.CONVERSATIONS(userId),
        id
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  fetchChatMessages = async (
    baseUrl: string,
    id: string,
    conversationId: string,
    meta: { limit: string; page: string } | undefined
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.CHATMESSAGES(id, conversationId, queryString)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  sendMessage = async (
    baseUrl: string,
    id: string,
    conversationId: string,
    data: { content: string }
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.SENDCHATMESSAGES(id, conversationId),
        data
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  putProposal = async (
    baseUrl: string,
    id: string,
    data: any
  ): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.PUTPROPOSALS(id),
        data
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  fetchBroadcast = async (
    baseUrl: string,
    id: string,
    data: { participants: string[]; content: string }
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.BROADCAST(id),
        data
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  hideChatEndPoint = async (
    baseUrl: string,
    id: string,
    conversationId: string,
    data: { isHidden: boolean }
  ): Promise<any> => {
    try {
      const apiResponse = await this.put(
        baseUrl + ENDPOINTS.HIDECHAT(id, conversationId),
        data
      );
      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };

  getWishlistRequest = async (
    baseUrl: string,
    userId: string,
    meta: any
  ): Promise<any> => {
    try {
      const queryString = new URLSearchParams(meta).toString();
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETWISHLIST(userId, meta ? queryString : '')
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  postWishlistRequest = async (
    baseUrl: string,
    userId: string,
    subCategoriesId: string
  ): Promise<any> => {
    try {
      const apiResponse = await this.post(
        baseUrl + ENDPOINTS.POSTWISHLIST(userId, subCategoriesId)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  deleteWishlistRequest = async (
    baseUrl: string,
    userId: string,
    subCategoriesId: string
  ): Promise<any> => {
    try {
      const apiResponse = await this.delete(
        baseUrl + ENDPOINTS.DELETEWISHLIST(userId, subCategoriesId)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
  getLocationRequest = async (
    baseUrl: string,
    userId: string
  ): Promise<any> => {
    try {
      const apiResponse = await this.get(
        baseUrl + ENDPOINTS.GETLOCATION(userId)
      );

      return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
    } catch (error) {
      throw prepareErrorResponse(error);
    }
  };
}
