import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { DocumentList } from "../components/DocumentList";
import { DocumentListItem, ApprovalListType } from "../types";
import useGetApprovalDocumentsQuery from "../api/useGetApprovalDocumentsQuery";

export const DocumentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") as ApprovalListType | null;
  const [docType, setDocType] = useState<ApprovalListType>(
    initialType || "TODO"
  );

  const { data: documents } = useGetApprovalDocumentsQuery(docType);

  const handleDocumentSelect = (doc: DocumentListItem) => {
    navigate(`/documents/${doc.docId}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1>결재 문서함</h1>
        <p className="text-muted-foreground mt-2">
          결재 문서를 확인하고 관리하세요
        </p>
      </div>

      <Tabs defaultValue="TODO" value={docType} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value={"TODO"} onClick={() => setDocType("TODO")}>
            내가 결재할 문서
          </TabsTrigger>
          <TabsTrigger value={"ONGOING"} onClick={() => setDocType("ONGOING")}>
            결재 진행중
          </TabsTrigger>
          <TabsTrigger
            value={"COMPLETED"}
            onClick={() => setDocType("COMPLETED")}
          >
            최종 결재완료
          </TabsTrigger>
        </TabsList>

        <DocumentList
          documents={documents || []}
          onSelectDocument={handleDocumentSelect}
        />
      </Tabs>
    </div>
  );
};
