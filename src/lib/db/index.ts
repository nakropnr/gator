import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import { readConfig } from "../../config";

const config = readConfig();
const conn = postgres({
  host: "localhost",
  port: 5432,
  database: "gator",
  username: "postgres",
  password: "postgres",
  ssl: false,
});
// const conn = postgres(config.dbUrl, { ssl: false });
export const db = drizzle(conn, { schema });