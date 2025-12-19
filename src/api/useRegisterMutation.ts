import { useMutation } from "@tanstack/react-query";
import { Register } from "../types";
import { fetchApi } from "./fetch";

export default function useRegisterMutation() {
  const mutation = useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: async (account: Register) => {
      return fetchApi("/auth/signup", account, {
        method: "POST",
      });
    },
  });

  return mutation;
}
