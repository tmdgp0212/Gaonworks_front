import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { EditDocumentModal } from "../components/EditDocumentModal";
import { RejectionModal } from "../components/RejectionModal";
import { ApprovalLineModal } from "../components/ApprovalLineModal";
import { ApproverSelected } from "../types";
import {
  CheckCircle,
  XCircle,
  Clock,
  User,
  Calendar,
  Building2,
  ArrowLeft,
  Edit,
  Trash,
  Users,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import useGetDocumentDetailQuery from "../api/useGetDocumentDetailQuery";
import useDocumentUpdateMutation from "../api/useDocumentUpdateMutation";
import useApprovalLineUpdateMutation from "../api/useApprovalLineUpdateMutation";
import useDocumentApproveMutation from "../api/useDocumentApproveMutation";
import useDocumentRejectMutation from "../api/useDocumentRejectMutation";
import { getDocumentStateBadge } from "../utils/getDocumentStateBadge";
import useDocumentDeleteMutation from "../api/useDocumentDeleteMutation";

export const DocumentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showEditModal, setShowEditModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [showApprovalLineModal, setShowApprovalLineModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const {
    data: document,
    isLoading,
    isError,
  } = useGetDocumentDetailQuery(Number(id));

  const { mutate: updateDocumentMutate } = useDocumentUpdateMutation(
    Number(id)
  );
  const { mutate: updateApprovalLineMutate } = useApprovalLineUpdateMutation(
    Number(id)
  );
  const { mutate: approveMutate } = useDocumentApproveMutation(Number(id));
  const { mutate: rejectMutate } = useDocumentRejectMutation(Number(id));
  const { mutate: deleteMutate } = useDocumentDeleteMutation(Number(id));

  const originApproverSelectFormat: ApproverSelected[] =
    document?.approvers.map((apr) => ({
      userId: apr.approverId,
      username: apr.approverName,
      departmentName: apr.approverDepartment,
      order: apr.order,
    })) || [];

  const updateApprovalLine = (approvers: ApproverSelected[]) => {
    const requestData = approvers.map((apr) => {
      return {
        approverId: apr.userId,
        order: apr.order,
      };
    });
    updateApprovalLineMutate(requestData);
  };

  if (isLoading) {
    return <div>로딩중...</div>;
  }

  if (!document || isError) {
    return <div>문서를 찾을 수 없습니다.</div>;
  }

  const isAuthor = document.writerId === user?.userId;

  const currentApprover = document.approvers.find(
    (a) => a.approverId === user?.userId && a.order === document.currentOrder
  );
  const canApprove = !!currentApprover;

  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        돌아가기
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <CardTitle>{document.title}</CardTitle>
                {getDocumentStateBadge(document.docState)}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {document.writer}
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  {document.departmentName}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(document.created_at).toLocaleString("ko-KR")}
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="p-4 bg-muted/30 rounded-lg whitespace-pre-wrap min-h-[200px]">
              {document.content}
            </div>
          </div>

          <Separator className="my-6" />

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5" />
              <h3>결재선</h3>
            </div>
            <div className="space-y-2">
              {document.approvers.map((approver) => (
                <div
                  key={approver.approverId}
                  className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full">
                    {approver.order}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>{approver.approverName}</span>
                      <span className="text-sm text-muted-foreground">
                        ({approver.approverDepartment})
                      </span>
                    </div>
                  </div>
                  <div>
                    {approver.state === "WAIT" && (
                      <Badge
                        variant="outline"
                        className="bg-orange-50 text-orange-700 border-orange-200"
                      >
                        <Clock className="w-3 h-3 mr-1" />
                        대기
                      </Badge>
                    )}
                    {approver.state === "CONFIRM" && (
                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          승인
                        </Badge>
                        {approver.updated_at && (
                          <span className="text-xs text-muted-foreground">
                            {new Date(approver.updated_at).toLocaleString(
                              "ko-KR"
                            )}
                          </span>
                        )}
                      </div>
                    )}
                    {approver.state === "REJECT" && (
                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant="outline"
                          className="bg-red-50 text-red-700 border-red-200"
                        >
                          <XCircle className="w-3 h-3 mr-1" />
                          반려
                        </Badge>
                        {document.comment && (
                          <span className="text-xs text-red-600">
                            {document.comment}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex gap-3">
            {canApprove && (
              <>
                <Button onClick={() => approveMutate()}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  승인
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => setShowRejectionModal(true)}
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  반려
                </Button>
              </>
            )}

            {isAuthor &&
              (document.docState === "DRAFT" ||
                document.docState === "REJECT") && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setShowEditModal(true)}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    내용 수정
                  </Button>
                  {document.docState !== "REJECT" && (
                    <Button
                      variant="outline"
                      onClick={() => setShowApprovalLineModal(true)}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      결재선 수정
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setShowDeleteDialog(true)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash className="w-4 h-4 mr-2" />
                    삭제
                  </Button>
                </>
              )}
          </div>
        </CardContent>
      </Card>

      <EditDocumentModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={(title, content) => updateDocumentMutate({ title, content })}
        initialTitle={document.title}
        initialContent={document.content}
      />

      <RejectionModal
        open={showRejectionModal}
        onClose={() => setShowRejectionModal(false)}
        onSubmit={(comment) => {
          rejectMutate({ comment });
        }}
      />

      <ApprovalLineModal
        open={showApprovalLineModal}
        onClose={() => setShowApprovalLineModal(false)}
        onSubmit={updateApprovalLine}
        initialApprovers={originApproverSelectFormat}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>문서를 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              이 작업은 되돌릴 수 없습니다. 문서가 영구적으로 삭제됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteMutate}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
