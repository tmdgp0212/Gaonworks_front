import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { toast } from "sonner";

export default function useDocumentRejectMutation(docId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["reject"],
    mutationFn: async (data: { comment: string }) => {
      return fetchApi(`/document/${docId}/reject`, data, {
        method: "PUT",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["document", docId] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("문서를 반려했습니다.");
    },
  });
}
