import { type MiddlewareFnType } from "../types/common";
import { getItems } from "../utils";

const getData: MiddlewareFnType = async (req, res, next) => {
  const { ok, token } = req;

  if (ok) {
    const result = await getItems(token, 1000, "20261218");
    req.items = result.contents;
  }

  next();
};

export default getData;
