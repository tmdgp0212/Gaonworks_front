import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DocumentList } from "../components/DocumentList";
import { DocumentListType } from "../types";
import useGetMyDocumentsQuery from "../api/useGetMyDocumentsQuery";
import { Button } from "../components/ui/button";
import { FilePlus } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

export const MyDocuments: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") as DocumentListType | null;

  const [docType, setDocType] = useState<DocumentListType>(
    initialType || "ONGOING"
  );
  const [page, setPage] = useState(0);

  const { data } = useGetMyDocumentsQuery(docType, page);

  const setCurrentPage = (page: number) => {
    setPage(page - 1);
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
