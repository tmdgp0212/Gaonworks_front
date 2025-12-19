import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DocumentList } from "../components/DocumentList";
import { DocumentListItem, MyDocumentListType } from "../types";
import useGetMyDocumentsQuery from "../api/useGetMyDocumentsQuery";
import { Button } from "../components/ui/button";
import { FilePlus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

export const MyDocuments: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") as MyDocumentListType | null;
  const [docType, setDocType] = useState<MyDocumentListType>(
    initialType || "ONGOING"
  );
  const { data: documents } = useGetMyDocumentsQuery(docType);

  const handleDocumentSelect = (doc: DocumentListItem) => {
    navigate(`/documents/${doc.docId}`);
  };

  return (
    <div>
      <div className="flex justify-between mb-8">
        <div>
          <h1>내 문서함</h1>
          <p className="text-muted-foreground mt-2">
            내가 작성한 문서를 확인하고 관리하세요
          </p>
        </div>

        <div className="flex justify-end items-end">
          <Button onClick={() => navigate("/create")}>
            <FilePlus />
            문서 기안
          </Button>
        </div>
      </div>
      <Tabs defaultValue="ONGOING" value={docType} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value={"ONGOING"} onClick={() => setDocType("ONGOING")}>
            결재 진행중
          </TabsTrigger>
          <TabsTrigger
            value={"COMPLETED"}
            onClick={() => setDocType("COMPLETED")}
          >
            결재 완료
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
