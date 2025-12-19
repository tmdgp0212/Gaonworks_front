import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentDetailResponse } from "../types";

export default function useGetDocumentDetailQuery(docId: number) {
  return useQuery<DocumentDetailResponse>({
    queryKey: ["document", docId],
    queryFn: async () => {
      return fetchApi(`/document/${docId}`, null, {});
    },
  });
}
