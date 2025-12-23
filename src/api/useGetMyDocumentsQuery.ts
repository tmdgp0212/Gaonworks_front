import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentListItem, DocumentListType, PageableResponse } from "../types";

export default function useGetMyDocumentsQuery(
  docType: DocumentListType,
  page: number
) {
  return useQuery<PageableResponse<DocumentListItem>>({
    queryKey: ["documents", "my", docType, page],
    queryFn: async () => {
      return fetchApi(
        `/document/my?type=${docType}&page=${page}&size=10&sort=docId,DESC`
      );
    },
  });
}
