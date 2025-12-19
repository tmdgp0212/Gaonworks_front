import React, { useEffect, useState } from "react";
import { ApproverSelected, UserInfo } from "../types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { ScrollArea } from "../components/ui/scroll-area";
import { ArrowUp, ArrowDown, X, Plus } from "lucide-react";
import useGetUsersQuery from "../api/useGetUsersQuery";
import { useAuth } from "../lib/auth-context";

interface ApprovalLineModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (approvers: ApproverSelected[]) => void;
  initialApprovers: ApproverSelected[];
}

export const ApprovalLineModal: React.FC<ApprovalLineModalProps> = ({
  open,
  onClose,
  onSubmit,
  initialApprovers,
}) => {
  const [selectedApprovers, setSelectedApprovers] = useState<
    ApproverSelected[]
  >([]);

  const { user } = useAuth();
  const { data: users = [] } = useGetUsersQuery();

  const addApprover = (user: UserInfo) => {
    if (selectedApprovers.some((a) => a.userId === user.userId)) {
      return;
    }

    const newApprover: ApproverSelected = {
      ...user,
      order: selectedApprovers.length + 1,
    };

    setSelectedApprovers([...selectedApprovers, newApprover]);
  };

  const removeApprover = (userId: string) => {
    const filtered = selectedApprovers.filter((a) => a.userId !== userId);
    // 순서 재정렬
    const reordered = filtered.map((a, index) => ({ ...a, order: index + 1 }));
    setSelectedApprovers(reordered);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newApprovers = [...selectedApprovers];
    [newApprovers[index - 1], newApprovers[index]] = [
      newApprovers[index],
      newApprovers[index - 1],
    ];
    const reordered = newApprovers.map((a, i) => ({ ...a, order: i + 1 }));
    setSelectedApprovers(reordered);
  };

  const moveDown = (index: number) => {
    if (index === selectedApprovers.length - 1) return;
    const newApprovers = [...selectedApprovers];
    [newApprovers[index], newApprovers[index + 1]] = [
      newApprovers[index + 1],
      newApprovers[index],
    ];
    const reordered = newApprovers.map((a, i) => ({ ...a, order: i + 1 }));
    setSelectedApprovers(reordered);
  };

  const handleSubmit = () => {
    onSubmit(selectedApprovers);
    onClose();
  };

  useEffect(() => {
    setSelectedApprovers(initialApprovers);
  }, [initialApprovers]);
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>결재선 선택</DialogTitle>
          <DialogDescription>결재자를 순서대로 선택하세요</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="mb-3">사용자 목록</h4>
            <ScrollArea className="h-[400px] border rounded-lg p-4">
              <div className="space-y-2">
                {users
                  .filter((approver) => approver.userId !== user?.userId)
                  .map((user) => (
                    <div
                      key={user.userId}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                      onClick={() => addApprover(user)}
                    >
                      <div>
                        <p>{user.username}</p>
                        <p className="text-sm text-muted-foreground">
                          {user.departmentName}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={selectedApprovers.some(
                          (a) => a.userId === user.userId
                        )}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
              </div>
            </ScrollArea>
          </div>

          <div>
            <h4 className="mb-3">
              선택된 결재자 ({selectedApprovers.length}명)
            </h4>
            <ScrollArea className="h-[400px] border rounded-lg p-4">
              {selectedApprovers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  결재자를 선택해주세요
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedApprovers.map((approver, index) => (
                    <div
                      key={approver.userId}
                      className="gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm">
                          {approver.order}
                        </div>

                        <p>{approver.username}</p>
                        <p className="text-sm text-muted-foreground">
                          {approver.departmentName}
                        </p>
                      </div>
                      <div className="flex justify-center items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => moveUp(index)}
                          disabled={index === 0}
                        >
                          <ArrowUp className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => moveDown(index)}
                          disabled={index === selectedApprovers.length - 1}
                        >
                          <ArrowDown className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeApprover(approver.userId)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={selectedApprovers.length === 0}
          >
            확인
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
