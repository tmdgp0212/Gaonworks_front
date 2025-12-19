import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { toast } from "sonner";

export default function useDocumentUpdateMutation(docId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["updateDocument"],
    mutationFn: async (data: { title: string; content: string }) => {
      return fetchApi(`/document/${docId}`, data, {
        method: "PUT",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["document", docId] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("문서가 수정되었습니다.");
    },
  });
}
