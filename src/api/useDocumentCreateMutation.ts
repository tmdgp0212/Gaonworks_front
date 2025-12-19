import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentRequest } from "../types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useDocumentCreateMutation() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["document", "create"],
    mutationFn: async (data: DocumentRequest) => {
      return fetchApi("/document", data, {
        method: "POST",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("문서가 기안되었습니다.");
      navigate("/documents/my");
    },
    onError: () => {
      toast.error("문서 기안에 실패했습니다.");
    },
  });
}
