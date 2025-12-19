import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { UserInfo } from "../types";

export default function useGetUsersQuery() {
  return useQuery<UserInfo[]>({
    queryKey: ["users"],
    queryFn: async () => {
      return fetchApi("/user");
    },
  });
}
