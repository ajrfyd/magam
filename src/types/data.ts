export type ItemType = {
  orderDate: string;
  msNo: string;
  slipFg: string;
  slipNo: string;
  vendor: string;
  vendorNm: string;
  deliveryDate: string;
  orderAmt: number;
  orderVat: number;
  vatFg: string;
  createDtime: string;
  orderId: string;
  remark: null;
  procFg: string;
  purchUserNm: null;
  purchDTime: null;
  centerNo: number;
  totalRequestCount: number;
  totalCompleteCount: number;
  totalFailCount: number;
  orderType: "AUTO" | "CMS";
};

type ResultDataType = {
  totalPages: number;
  page: number;
  totalElements: number;
  pageStart: number;
  pageEnd: number;
  numberOfElements: 24;
  size: number;
  contents: ItemType[];
};
