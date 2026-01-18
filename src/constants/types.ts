import { ROLES } from './roles';
import { STATUS } from './status-types';

export interface DataType {
  id: React.Key;
  companyname: string;
  monthlyusage: string;
  category: string;
  status: string;
  created: any;
  lastactivity: any;
}

export interface newUserType {
  name: string;
  designation: string;
  department: string;
  memberSince: string;
  status: string;
  action: string;
}

export type HtmlButtonType = 'button' | 'submit' | 'reset';

interface UserData {
  id: number;
  accessToken: string;
}

export type UserOrNull = UserData | null;

export interface ConversationsUser {
  id: string;
  name: string;
  organizationName: string;
  type: string;
}

export interface ConversationsObject {
  id: string;
  updatedAt: string;
  user: ConversationsUser[];
  messageCount: number;
}

interface ConversationsObjectList {
  items: ConversationsObject[];
  meta: {
    currentPage: number;
    itemCount: number;
    itemsPerPage: number;
    totalItems: number;
    totalPages: number;
  };
}

export type ConversationsList = ConversationsObjectList | null;

export type usersSearchObject = {
  search?: string;
  type?: ROLES;
  status?: STATUS;
  page: number;
  product?: string;
  limit: number;
  location?: string;
};

export type userParam = {
  status?: STATUS;
  page: number;
  limit: number;
};
