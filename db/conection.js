import { db } from "./config.js";

export const conection = async () => {
  return await db.authenticate()
}

