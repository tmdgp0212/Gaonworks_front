import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { TabsContent } from "./ui/tabs";
import { useAuth } from "../lib/auth-context";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import useLoginMutation from "../api/useLoginMutation";
import { Login, UserInfo } from "../types";

function LoginForm() {
  const navigate = useNavigate();
  const { setUserInfo } = useAuth();
  const { mutate } = useLoginMutation();

  const [loginData, setLoginData] = useState<Login>({
    userId: "",
    password: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    mutate(loginData, {
      onSuccess(data: UserInfo) {
        setUserInfo(data);
        toast.success("로그인 성공!");
        navigate("/");
      },
      onError(e) {
        toast.error("아이디 또는 비밀번호가 올바르지 않습니다.");
      },
    });
  };

  return (
    <TabsContent value="login">
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-username">아이디</Label>
          <Input
            id="login-userId"
            type="text"
            placeholder="아이디를 입력하세요"
            value={loginData.userId.trim()}
            onChange={(e) =>
              setLoginData({ ...loginData, userId: e.target.value.trim() })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="login-password">비밀번호</Label>
          <Input
            id="login-password"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={loginData.password.trim()}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value.trim() })
            }
          />
        </div>
        {/* <div className="border p-2 rounded text-muted-foreground text-sm">
          <p>테스트 계정</p>
          <p>admin / admin (경영지원팀 - 김관리)</p>
          <p>john / 1234 (개발팀 - 홍길동)</p>
          <p>jane / 1234 (인사팀 - 김영희)</p>
          <p>manager / 1234 (경영지원팀 - 이부장)</p>
        </div> */}
        <Button type="submit" className="w-full">
          로그인
        </Button>
      </form>
    </TabsContent>
  );
}

export default LoginForm;
