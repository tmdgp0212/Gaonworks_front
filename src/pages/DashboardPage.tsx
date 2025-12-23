import React from "react";
import { useAuth } from "../lib/auth-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Clock, CheckCircle, AlertCircle } from "lucide-react";
import useGetApprovalDocumentsQuery from "../api/useGetApprovalDocumentsQuery";
import { getDocumentStateBadge } from "../utils/getDocumentStateBadge";
import useGetMyDocumentsQuery from "../api/useGetMyDocumentsQuery";
import { useNavigate } from "react-router-dom";

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: myProgressDocuments } = useGetMyDocumentsQuery("ONGOING", 0);
  const { data: myDoneDocuments } = useGetMyDocumentsQuery("COMPLETED", 0);
  const { data: toApprove } = useGetApprovalDocumentsQuery("TODO", 0);
  const { data: pendingDocuments } = useGetApprovalDocumentsQuery("ONGOING", 0);
  const { data: approvedDocuments } = useGetApprovalDocumentsQuery(
    "COMPLETED",
    0
  );

  const stats = [
    {
      title: "결재 대기중",
      value: toApprove?.totalElements,
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
      path: "/documents/approval?type=TODO",
    },
    {
      title: "진행중인 문서",
      value: pendingDocuments?.totalElements,
      icon: AlertCircle,
      color: "bg-blue-100 text-blue-600",
      path: "/documents/approval?type=PROCESS",
    },
    {
      title: "결재 완료",
      value: approvedDocuments?.totalElements,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
      path: "/documents/approval?type=COMPLETE",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1>대시보드</h1>
        <p className="text-muted-foreground mt-2">
          안녕하세요, {user?.username}님 ({user?.departmentName})
        </p>
      </div>

      <h2 className="mb-2 text-lg">결재 문서</h2>
      <div className="grid grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} onClick={() => navigate(stat.path)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mb-2 mt-8 text-lg">내 문서</h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>최근 기안 문서</CardTitle>
          </CardHeader>
          <CardContent>
            {myProgressDocuments && myProgressDocuments?.totalElements === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                기안한 문서가 없습니다.
              </p>
            ) : (
              <div
                className="space-y-3"
                onClick={() =>
                  navigate(
                    `/documents/${myProgressDocuments?.content[0].docId}`
                  )
                }
              >
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="truncate">
                      {myProgressDocuments?.content[0].title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(
                        myProgressDocuments?.content[0].created_at!
                      ).toLocaleString("ko-KR")}
                    </p>
                  </div>
                  <div>
                    {getDocumentStateBadge(
                      myProgressDocuments?.content[0].docState!
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card onClick={() => navigate("/documents/my?type=PROGRESS")}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              진행중인 문서
            </CardTitle>
            <div className={`p-2 rounded-lg bg-blue-100 text-blue-600`}>
              <AlertCircle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{myProgressDocuments?.totalElements}</div>
          </CardContent>
        </Card>
        <Card onClick={() => navigate("/documents/my?type=DONE")}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-muted-foreground">
              결재 완료
            </CardTitle>
            <div className={`p-2 rounded-lg bg-green-100 text-green-600`}>
              <CheckCircle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{myDoneDocuments?.totalElements}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
