import express, { json, Request, Response } from "express";

export default function createApp() {
  const app = express();

  app.use(json());

  app.get("/", (req: Request, res: Response) => {
    res.status(200).json({ player: "beckham" });
  });

  return app;
}
