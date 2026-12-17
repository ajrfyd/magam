const { ENDPOINTGD } = process.env;

export const getItems = async (
  token: string,
  size: number = 20,
  d: string = `${new Date().getFullYear()}${new Date().getMonth() + 1}${Number(
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Seoul",
      day: "numeric",
    })
  )}`
) =>
  await fetch(
    `${ENDPOINTGD}?startDate=${d}&endDate=${d}&page=0&row=${size}&vendor=&procFg=1`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    }
  ).then((i) => i.json());
