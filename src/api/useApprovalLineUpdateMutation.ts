import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { ApproverRequest } from "../types";
import { toast } from "sonner";

export default function useApprovalLineUpdateMutation(docId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["document", docId],
    mutationFn: async (data: ApproverRequest[]) => {
      return fetchApi(`/document/${docId}/approver`, data, {
        method: "PUT",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["document", docId] });
      toast.success("결재선이 수정되었습니다.");
    },
  });
}
