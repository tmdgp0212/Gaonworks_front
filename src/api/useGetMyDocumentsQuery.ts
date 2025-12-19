import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { DocumentListItem, MyDocumentListType } from "../types";

export default function useGetMyDocumentsQuery(docType: MyDocumentListType) {
  return useQuery<DocumentListItem[]>({
    queryKey: ["documents", "my", docType],
    queryFn: async () => {
      return fetchApi(`/document/my?type=${docType}`);
    },
  });
}
