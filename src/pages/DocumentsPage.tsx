import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { DocumentList } from "../components/DocumentList";
import { DocumentListType } from "../types";
import useGetApprovalDocumentsQuery from "../api/useGetApprovalDocumentsQuery";

export const DocumentsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") as DocumentListType | null;

  const [docType, setDocType] = useState<DocumentListType>(
    initialType || "TODO"
  );
  const [page, setPage] = useState(0);

  const { data } = useGetApprovalDocumentsQuery(docType, page);

  const setCurrentPage = (page: number) => {
    setPage(page - 1);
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

        {data ? (
          <DocumentList
            data={data}
            currentPage={page + 1}
            setCurrentPage={setCurrentPage}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>결재 상태</TableHead>
                <TableHead>문서 제목</TableHead>
                <TableHead>기안자</TableHead>
                <TableHead>기안 부서</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  문서가 없습니다.
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        )}
      </Tabs>
    </div>
  );
};
