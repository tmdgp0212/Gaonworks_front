export const fetchApi = async (
  url: String = "",
  data: Object | null = null,
  options?: RequestInit
) => {
  const result = await fetch(`http://localhost:8080/api${url}`, {
    ...options,
    body: data ? JSON.stringify(data) : null,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    credentials: "include",
  })
    .then((res) => {
      if (!res.ok) {
        console.error("RES NOT OK");
        console.log(res);
        throw new Error();
      }

      return res.json();
    })
    .catch((e) => {
      console.error("ERROR CATCH");
      console.log(e);
      throw new Error();
    });

  return result;
};
