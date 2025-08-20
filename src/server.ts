import express, { Request, Response } from "express";
import router from "./Routes/index.js";

const app = express();
const PORT = 3000;

app.get("/", (request: Request, response: Response) => {
  response.status(200).send("<h1>Hello World</h1>");
});

app.use(router);

app.use(express.json());

app
  .listen(PORT, () => {
    console.log("Servidor rodando na porta: ", PORT);
  })
  .on("error", (error) => {
    throw new Error(error.message);
  });
