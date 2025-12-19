import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentListItem, ApprovalListType } from "../types";

export default function useGetApprovalDocumentsQuery(
  docType: ApprovalListType
) {
  return useQuery<DocumentListItem[]>({
    queryKey: ["documents", "approval", docType],
    queryFn: async () => {
      return fetchApi(`/document/approval?type=${docType}`);
    },
  });
}
