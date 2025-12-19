import { useMutation } from "@tanstack/react-query";
import { Login } from "../types";
import { fetchApi } from "./fetch";

export default function useLoginMutation() {
  const mutation = useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: async (account: Login) => {
      return fetchApi("/auth/login", account, {
        method: "POST",
      });
    },
  });

  return mutation;
}
