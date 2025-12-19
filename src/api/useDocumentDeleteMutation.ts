import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useDocumentDeleteMutation(docId: number) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["document", "delete"],
    mutationFn: async () => {
      return fetchApi(`/document/${docId}`, null, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["document", docId] });
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("문서가 삭제되었습니다.");
      navigate("/documents/my");
    },
  });
}
