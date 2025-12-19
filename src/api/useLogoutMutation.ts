import { useMutation } from "@tanstack/react-query";
import { fetchApi } from "./fetch";

export default function useLogoutMutation() {
  const mutation = useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: async () => {
      return fetchApi("/auth/logout", null, {
        method: "POST",
      });
    },
  });

  return mutation;
}
