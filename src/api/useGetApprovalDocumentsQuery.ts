import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentListItem, DocumentListType, PageableResponse } from "../types";

export default function useGetApprovalDocumentsQuery(
  docType: DocumentListType,
  page: number
) {
  return useQuery<PageableResponse<DocumentListItem>>({
    queryKey: ["documents", "approval", docType, page],
    queryFn: async () => {
      return fetchApi(
        `/document/approval?type=${docType}&page=${page}&size=10&sort=docId,DESC`
      );
    },
  });
}
