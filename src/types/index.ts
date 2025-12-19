export type MyDocumentListType = "ONGOING" | "COMPLETED";
export type ApprovalListType = "TODO" | "ONGOING" | "COMPLETED";
export type DocumentStateType = "DRAFT" | "PROCESS" | "REJECT" | "DONE";
export type ApprovalStateType = "WAIT" | "CONFIRM" | "REJECT";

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
