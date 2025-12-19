import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth-context";
import { Button } from "../components/ui/button";
import {
  LayoutDashboard,
  FileText,
  FilePlus,
  LogOut,
  FileCheck,
  FilePenLine,
} from "lucide-react";
import useLogoutMutation from "../api/useLogoutMutation";
import { toast } from "sonner";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { mutate } = useLogoutMutation();

  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: () => {
        logout();
        navigate("/login");
      },
      onError: () => {
        toast.error("잠시 후 다시 시도해주세요");
      },
    });
  };

  const menuItems = [
    { path: "/", icon: LayoutDashboard, label: "대시보드" },
    {
      path: "/documents/my",
      icon: FilePenLine,
      label: "내 문서함",
    },
    { path: "/documents/approval", icon: FileText, label: "결재 문서함" },
    { path: "/create", icon: FilePlus, label: "문서 기안" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <h2>전자결재 시스템</h2>
          </div>

          {user && (
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm">{user.username}</p>
                <p className="text-xs text-muted-foreground">
                  {user.departmentName}
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                로그아웃
              </Button>
            </div>
          )}
        </div>
      </header>

      {user && (
        <nav className="border-b bg-card">
          <div className="container mx-auto px-4">
            <div className="flex gap-1">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant="ghost"
                    className={`rounded-none border-b-2 ${
                      isActive
                        ? "border-primary text-primary"
                        : "border-transparent"
                    }`}
                    onClick={() => navigate(item.path)}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>

      <footer className="border-t py-6 bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 전자결재 시스템. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
