import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth-context";
import { ApproverRequest, ApproverSelected, DocumentRequest } from "../types";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { ApprovalLineModal } from "../components/ApprovalLineModal";
import { FileText, Users } from "lucide-react";
import { toast } from "sonner";
import useDocumentCreateMutation from "../api/useDocumentCreateMutation";

export const CreateDocumentPage: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [approvers, setApprovers] = useState<ApproverSelected[]>([]);
  const [showApprovalModal, setShowApprovalModal] = useState(false);

  const { mutate, isPending } = useDocumentCreateMutation();

  const handleSubmit = () => {
    if (!title.trim()) {
      toast.error("제목을 입력해주세요.");
      return;
    }
    if (!content.trim()) {
      toast.error("내용을 입력해주세요.");
      return;
    }

    if (!approvers.length) {
      toast.error("결재선을 선택해주세요.");
      // setShowApprovalModal(true);
      return;
    }

    const document: DocumentRequest = {
      title,
      content,
      approvers: approvers.map((apr) => {
        return {
          approverId: apr.userId,
          order: apr.order,
        };
      }),
    };

    mutate(document);
  };

  const handleApprovalLineSubmit = (selectedApprovers: ApproverSelected[]) => {
    setApprovers(selectedApprovers);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1>문서 기안</h1>
        <p className="text-muted-foreground mt-2">
          새로운 문서를 작성하고 결재를 요청하세요
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            문서 정보
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">제목</Label>
            <Input
              id="title"
              placeholder="문서 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">내용</Label>
            <Textarea
              id="content"
              placeholder="문서 내용을 입력하세요"
              className="min-h-[300px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div
            className="p-4 bg-muted/50 rounded-lg hover:bg-muted"
            onClick={() => setShowApprovalModal(true)}
          >
            <div className="flex items-center justify-between ">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-muted-foreground" />
                <p>결재선</p>
                <p className="text-sm text-muted-foreground">
                  {approvers.length > 0
                    ? `${approvers.length}명 선택됨`
                    : "결재자를 선택해주세요"}
                </p>
              </div>
            </div>
            {approvers.length > 0 && (
              <div className="space-y-2 mt-2">
                <div className="flex flex-wrap gap-2">
                  {approvers.map((approver) => (
                    <div
                      key={approver.userId}
                      className="flex items-center gap-2 px-3 py-2 bg-primary/10 border border-primary/20 rounded-lg"
                    >
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                        {approver.order}
                      </span>
                      <span>{approver.username}</span>
                      <span className="text-sm text-muted-foreground">
                        ({approver.departmentName})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleSubmit}
              className="flex-1"
              disabled={isPending}
            >
              {isPending ? "기안 중..." : "결재 요청"}
            </Button>
            <Button variant="outline" onClick={() => navigate(-1)}>
              취소
            </Button>
          </div>
        </CardContent>
      </Card>

      <ApprovalLineModal
        open={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        onSubmit={handleApprovalLineSubmit}
        initialApprovers={approvers}
      />
    </div>
  );
};
