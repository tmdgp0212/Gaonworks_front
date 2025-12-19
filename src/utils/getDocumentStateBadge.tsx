import { AlertCircle, CheckCircle, Clock, XCircle } from "lucide-react";
import { DocumentListItem } from "../types";
import { Badge } from "../components/ui/badge";

export const getDocumentStateBadge = (status: DocumentListItem["docState"]) => {
  switch (status) {
    case "DRAFT":
      return (
        <Badge
          variant="outline"
          className="bg-orange-50 text-orange-700 border-orange-200"
        >
          <Clock className="w-3 h-3 mr-1" />
          대기중
        </Badge>
      );
    case "PROCESS":
      return (
        <Badge
          variant="outline"
          className="bg-blue-100 text-blue-600 border-blue-200"
        >
          <AlertCircle className="w-3 h-3 mr-1" />
          진행중
        </Badge>
      );
    case "REJECT":
      return (
        <Badge
          variant="outline"
          className="bg-red-50 text-red-700 border-red-200"
        >
          <XCircle className="w-3 h-3 mr-1" />
          반려
        </Badge>
      );
    case "DONE":
      return (
        <Badge
          variant="outline"
          className="bg-blue-50 text-blue-700 border-blue-200"
        >
          <CheckCircle className="w-3 h-3 mr-1" />
          최종완료
        </Badge>
      );
    default:
      return <Badge variant="outline">알 수 없음</Badge>;
  }
};
