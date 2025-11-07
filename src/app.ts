import express from "express";
import type { Request, Response, Application } from "express";
import { logger } from "./logger.js";
import { ratelimiter } from "./rateLimiter.js";
import http from "http";
const app: Application = express();

const port: number = 4000;

app.use(logger);
app.use(ratelimiter);
app.get("/", (_req: Request, res: Response) => {
  res.send("<h1>Hello World from 4biddencoder[dot]tech</h1>");
});

app.listen(port, () => {
  sendRequest(10);
  console.log(`Server is running perfectly fine on port : ${port}`);
});
// Testing function to test the our rate limiter
async function sendRequest(count: number) {
  const url = "http://localhost:4000/";

  // Helper: make one HTTP GET request as a Promise
  const makeRequest = (id: number): Promise<void> => {
    return new Promise((resolve, reject) => {
      http
        .get(url, (res) => {
          console.log(`Request #${id} → Status: ${res.statusCode}`);

          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => {
            console.log(`Response #${id}: ${data}\n`);
            resolve();
          });
        })
        .on("error", (err) => {
          console.error(`Request #${id} failed: ${err.message}`);
          reject(err);
        });
    });
  };

  // Sequential: one after another
  for (let i = 1; i <= count; i++) {
    await makeRequest(i);
  }
}
