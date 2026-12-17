import { type MiddlewareFnType } from "../types/common";
import { login as l } from "../utils";

const login: MiddlewareFnType = async (req, res, next) => {
  try {
    const result = await l();
    const token = await result.text();

    req.token = token;
    req.ok = result.ok;
    req.status = result.status;
  } catch (e) {
    console.log(e);
  }

  next();
};

export default login;
