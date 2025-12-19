import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { toast } from "sonner";

export default function useDocumentApproveMutation(docId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["approve"],
    mutationFn: async () => {
      return fetchApi(`/document/${docId}/approve`, null, {
        method: "PUT",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["document", docId] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("문서를 승인했습니다.");
    },
  });
}
