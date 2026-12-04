import { createServer } from "node:http";
import type { Config } from "@netlify/server";
import app from "../../artifacts/api-server/src/app";

export const config: Config = { path: "/api/*" };

export default createServer(app);
