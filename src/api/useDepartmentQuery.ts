import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./fetch";
import { Department } from "../types";

export default function useDepartmentQuery() {
  return useQuery<Department[]>({
    queryKey: ["department"],
    queryFn: async () => {
      return fetchApi("/department");
    },
  });
}
