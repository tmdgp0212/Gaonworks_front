export type DocumentListType = "TODO" | "ONGOING" | "COMPLETED";
export type DocumentStateType = "DRAFT" | "PROCESS" | "REJECT" | "DONE";
export type ApprovalStateType = "WAIT" | "CONFIRM" | "REJECT";

export interface PageableResponse<T> {
  content: T[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: {
    offset: number;
    pageNumber: number;
    pageSize: number;
    paged: boolean;
    sort: { empty: boolean; sorted: boolean; unsorted: boolean };
    unpaged: boolean;
  };
  size: number;
  sort: { empty: boolean; sorted: boolean; unsorted: boolean };
  totalElements: number;
  totalPages: number;
}

export interface Login {
  userId: string;
  password: string;
}

export interface Register {
  userId: string;
  password: string;
  username: string;
  departmentId: number;
}

export interface UserInfo {
  userId: string;
  username: string;
  departmentName: string;
}

export interface Department {
  departmentId: number;
  departmentName: string;
}

export interface DocumentRequest {
  title: string;
  content: string;
  approvers: ApproverRequest[];
}

export interface DocumentListItem {
  docId: number;
  title: string;
  writer: string;
  departmentName: string;
  docState: DocumentStateType;
  created_at: string;
  updated_at: string;
}

export interface DocumentDetail {
  docId: number;
  writer: string;
  writerId: string;
  departmentName: string;
  title: string;
  content: string;
  docState: DocumentStateType;
  currentOrder: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentDetailResponse extends DocumentDetail {
  approvers: ApproveListItem[];
}

export interface ApproverSelected extends UserInfo {
  order: number;
}

export interface ApproverRequest {
  approverId: string;
  order: number;
}

export interface ApproveListItem {
  approverId: string;
  approverName: string;
  approverDepartment: string;
  state: ApprovalStateType;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: UserInfo | null;
  setUserInfo: (user: UserInfo) => void;
  logout: () => void;
  isAuthenticated: boolean;
}
