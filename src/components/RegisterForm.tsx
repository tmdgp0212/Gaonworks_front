import React, { useEffect, useState } from "react";
import { useAuth } from "../lib/auth-context";
import { toast } from "sonner";
import { TabsContent } from "./ui/tabs";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import useRegisterMutation from "../api/useRegisterMutation";
import { Department, Register } from "../types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import useDepartmentQuery from "../api/useDepartmentQuery";

function RegisterForm({
  setTabState,
}: {
  setTabState: React.Dispatch<React.SetStateAction<"login" | "register">>;
}) {
  const { data } = useDepartmentQuery();
  const { mutate } = useRegisterMutation();

  const [departments, setDepartments] = useState<Department[]>([]);

  const [registerData, setRegisterData] = useState<Register>({
    userId: "",
    password: "",
    username: "",
    departmentId: 0,
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !registerData.userId ||
      !registerData.password ||
      !registerData.username ||
      registerData.departmentId == 0
    ) {
      toast.error("모든 필드를 입력해주세요.");
      return;
    }

    mutate(registerData, {
      onSuccess: () => {
        toast.success("회원가입 성공! 로그인해주세요.");
        setRegisterData({
          userId: "",
          password: "",
          username: "",
          departmentId: 0,
        });
        setTabState("login");
      },
      onError: () => {
        toast.error("이미 존재하는 아이디입니다.");
      },
    });
  };

  useEffect(() => {
    if (data) {
      setDepartments(data);
    }
  }, [data]);

  return (
    <TabsContent value="register">
      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="register-username">아이디</Label>
          <Input
            id="register-userId"
            type="text"
            placeholder="아이디를 입력하세요"
            value={registerData.userId.trim()}
            maxLength={20}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                userId: e.target.value.trim(),
              })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-password">비밀번호</Label>
          <Input
            id="register-password"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={registerData.password.trim()}
            maxLength={16}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                password: e.target.value.trim(),
              })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-username">이름</Label>
          <Input
            id="register-username"
            type="text"
            placeholder="이름을 입력하세요"
            value={registerData.username.trim()}
            maxLength={12}
            onChange={(e) =>
              setRegisterData({
                ...registerData,
                username: e.target.value.trim(),
              })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-department">부서</Label>
          <Select
            onValueChange={(value) =>
              setRegisterData({ ...registerData, departmentId: Number(value) })
            }
          >
            <SelectTrigger id="register-department">
              <SelectValue placeholder="부서를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem value={`${dept.departmentId}`}>
                  {dept.departmentName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" className="w-full">
          회원가입
        </Button>
      </form>
    </TabsContent>
  );
}

export default RegisterForm;
