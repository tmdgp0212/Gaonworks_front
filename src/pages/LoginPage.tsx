import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { FileCheck } from "lucide-react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export const LoginPage: React.FC = () => {
  const [tabState, setTabState] = useState<"login" | "register">("login");
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <FileCheck className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <CardTitle>전자결재 시스템</CardTitle>
          <CardDescription>로그인하여 문서 결재를 시작하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" value={tabState}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger
                onClick={() => {
                  setTabState("login");
                }}
                value="login"
              >
                로그인
              </TabsTrigger>
              <TabsTrigger
                onClick={() => {
                  setTabState("register");
                }}
                value="register"
              >
                회원가입
              </TabsTrigger>
            </TabsList>
            {/* 로그인 탭 */}
            <LoginForm />
            {/* 회원가입 탭 */}
            <RegisterForm setTabState={setTabState} />
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
