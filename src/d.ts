import { type ItemType } from "./types/data";

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: string;
      ENDPOINTLG: string;
      ENDPOINTGD: string;
      PSD: string;
    }
  }

  namespace Express {
    interface Request {
      token: string;
      status: number;
      ok: boolean;
      items: ItemType[];
    }
  }
}

export {};
