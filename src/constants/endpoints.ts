export const limit = 10;

const ENDPOINTS = {
  LOGIN: `auth/users/login`,
  LOGOUT: 'auth/users/logout',
  DASHBOARDCOUNT: `users/dashboard/count`,
  SUPPLIERLIST: (queryString: string) =>
    `users?type=SUPPLIER${queryString ? `&${queryString}` : ''}`,
  BUYERLIST: (queryString: string) =>
    `users?type=BUYER${queryString ? `&${queryString}` : ''}`,
  DELETEUSER: (id: string) => `users/${id}`,
  GETUSER: (id: string) => `users/${id}`,
  UPDATESTATUS: (id: string) => `users/${id}/status`,
  SIGNUP: `auth/users/signup`,
  ROLES: `roles`,
  ONBOARDING: (id: string) => `users/${id}/organization`,
  UPDATEACCOUNT: (id: string) => `users/${id}`,
  UPLOADPICTURE: `attachments/upload-file`,
  VERIFYTOKEN: (id: string) => `auth/users/verify-token/${id}`,
  FORGETPASSWORD: `auth/users/forgot-password`,
  RESETPASSWORD: (id: string) => `auth/users/reset-password/${id}`,
  MANAGEDUSER: (id: string) => `users/${id}/managed-users`,
  USERROLE: (id: string, queryString?: string) =>
    `users/${id}/roles${queryString ? `?${queryString}` : ''}`,
  FEATURES: `features`,
  PERMISSIONS: (id: string) => `roles/${id}/permissions`,
  ROLEID: (id: string) => `roles/${id}`,
  AVAILABLEPERMISSIONS: 'permissions',
  SEARCHUSER: (queryString: string) =>
    `users/search${queryString ? `?${queryString}` : ''}`,
  SENDINVITE: (id: string) => `users/${id}/send-invite`,
  REPORTINGS: (queryString: string) =>
    `users/email-invites${queryString ? `?${queryString}` : ''}`,
  CHANGEPASSWORD: `auth/users/reset-password`,
  GETPRODUCTS: (id: string, queryString: string) =>
    `users/${id}/products${queryString ? `?${queryString}` : ''}`,
  GETCATEGORIES: `categories`,
  GETSUBCATEGORIES: (id: string) => `categories/${id}`,
  ADDPRODUCT: (id: string) => `users/${id}/products`,
  PUTPRODUCT: (id: string) => `products/${id}`,
  DELETEPRODUCT: (id: string) => `products/${id}`,
  VIEWPRODUCT: (id: string) => `products/${id}`,
  GETPRODUCTSLISTING: (id: string, search: string) =>
    `users/${id}/products/search?query=${search}`,
  GETPROPOSALISTING: (id: string, queryString: string) =>
    `users/${id}/proposals${queryString ? `?${queryString}` : ''}`,
  POSTPROPOSALS: (id: string) => `users/${id}/proposals`,
  DELETEPROPOSALS: (id: string) => `proposals/${id}`,
  VIEWPROPOSAL: (id: string, userId: string) =>
    `users/${userId}/proposals/${id}`,
  GETBUYERORGANIZATIONS: (queryString: string) =>
    `users/organizations${queryString ? `?${queryString}` : ''}`,
  PATCHPROPOSALSTATUS: (id: string) => `proposals/${id}/status`,
  CONVERSATIONS: (id: string, queryString?: string) =>
    `users/${id}/conversations${queryString ? `?${queryString}` : ''}`,
  SENDCHATMESSAGES: (id: string, conversationId: string) =>
    `users/${id}/conversations/${conversationId}/messages`,
  CHATMESSAGES: (id: string, conversationId: string, queryString: string) =>
    `users/${id}/conversations/${conversationId}/messages${
      queryString ? `?${queryString}` : ''
    }`,
  PUTPROPOSALS: (id: string) => `proposals/${id}`,
  BROADCAST: (id: string) => `users/${id}/conversations/broadcast-message`,
  HIDECHAT: (id: string, conversationId: string) =>
    `users/${id}/conversations/${conversationId}`,
  GETWISHLIST: (userId: string, queryString: string) =>
    `users/${userId}/products-wishlist${queryString ? `?${queryString}` : ''}`,
  POSTWISHLIST: (userId: string, subCategoriesId: string) =>
    `users/${userId}/wishlist/${subCategoriesId}`,
  DELETEWISHLIST: (userId: string, subCategoriesId: string) =>
    `users/${userId}/wishlist/${subCategoriesId}`,
  GETLOCATION: (userId: string) => `users/${userId}/locations`,
};

export default ENDPOINTS;
