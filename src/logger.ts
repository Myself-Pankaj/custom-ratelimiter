import type { NextFunction, Request, Response } from "express";

export const logger = (req: Request, _res: Response, next: NextFunction) => {
  console.log(
    `Logger_response Date : ${new Date().toISOString()} Ip : ${
      req.ip
    }  Method : ${req.method}`
  );
  next();
};
