const { ENDPOINTLG, PSD, PORT } = process.env;

export const login = async () =>
  await fetch(`${ENDPOINTLG}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: "s001", password: PSD }),
  });
