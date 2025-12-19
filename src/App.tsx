import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./lib/auth-context";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardPage } from "./pages/DashboardPage";
import { CreateDocumentPage } from "./pages/CreateDocumentPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { DocumentDetailPage } from "./pages/DocumentDetailPage";
import { Toaster } from "./components/ui/sonner";
import { LoginPage } from "./pages/LoginPage";
import { MyDocuments } from "./pages/MyDocuments";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// 초기 데모 데이터 생성
const initializeDemoData = () => {
  const users = localStorage.getItem("users");
  if (!users) {
    const demoUsers = [
      {
        id: "user-1",
        username: "admin",
        password: "admin",
        name: "김관리",
        department: "경영지원팀",
      },
      {
        id: "user-2",
        username: "john",
        password: "1234",
        name: "홍길동",
        department: "개발팀",
      },
      {
        id: "user-3",
        username: "jane",
        password: "1234",
        name: "김영희",
        department: "인사팀",
      },
      {
        id: "user-4",
        username: "manager",
        password: "1234",
        name: "이부장",
        department: "경영지원팀",
      },
    ];
    localStorage.setItem("users", JSON.stringify(demoUsers));
  }

  const documents = localStorage.getItem("documents");
  if (!documents) {
    localStorage.setItem("documents", JSON.stringify([]));
  }
};

export default function App() {
  useEffect(() => {
    initializeDemoData();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/create"
                element={
                  <ProtectedRoute>
                    <CreateDocumentPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/documents/my"
                element={
                  <ProtectedRoute>
                    <MyDocuments />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/documents/approval"
                element={
                  <ProtectedRoute>
                    <DocumentsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/documents/:id"
                element={
                  <ProtectedRoute>
                    <DocumentDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <Toaster />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
