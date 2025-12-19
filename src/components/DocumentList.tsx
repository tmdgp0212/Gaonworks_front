import React, { useState } from "react";
import { DocumentListItem } from "../types";
import { Card, CardContent } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { getDocumentStateBadge } from "../utils/getDocumentStateBadge";

interface DocumentListProps {
  documents: DocumentListItem[];
  onSelectDocument?: (document: DocumentListItem) => void;
  itemsPerPage?: number;
}

export const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  onSelectDocument,
}) => {
  const [selectedDoc, setSelectedDoc] = useState<DocumentListItem | null>(null);

  const handleRowClick = (doc: DocumentListItem) => {
    setSelectedDoc(doc);
    onSelectDocument?.(doc);
  };

  return (
    <div>
      <Card>
        <CardContent className="p-0">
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
              {documents.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-muted-foreground"
                  >
                    문서가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                documents.map((doc) => (
                  <TableRow
                    key={doc.docId}
                    className={`cursor-pointer hover:bg-muted/50 ${
                      selectedDoc?.docId === doc.docId ? "bg-primary/5" : ""
                    }`}
                    onClick={() => handleRowClick(doc)}
                  >
                    <TableCell>{getDocumentStateBadge(doc.docState)}</TableCell>
                    <TableCell>{doc.title}</TableCell>
                    <TableCell>{doc.writer}</TableCell>
                    <TableCell>{doc.departmentName}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
