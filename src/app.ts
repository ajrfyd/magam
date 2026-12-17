/// <reference path="./d.ts" />
import "dotenv/config";
import dotenv from "dotenv";
import express from "express";
import { login, log, getItems } from "./utils";
import lmw from "./middlewares/login";
import getData from "./middlewares/getData";
import path from "path";
// dotenv.config({ path: "./.env" });

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "html"));

const { PORT } = process.env;

const d = `${new Date().getFullYear()}${
  new Date().getMonth() + 1
}${new Date().getDate()}`;

app.use(lmw);

app.get("/", getData, async (req, res) => {
  req.ok === true
    ? res.render("main", { items: req.items })
    : res.render("error", { status: req.status });
});

app.use(
  (
    err: unknown,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.log(err, "Err!!!!!");
  }
);

app.listen(PORT, () => {
  console.log(`Server listen port:${PORT}`);
});
