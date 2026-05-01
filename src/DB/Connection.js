import mongoose from "mongoose";
import { DB_URL } from "../../config/app.config.js";

async function testDbConnection() {
  try {
    await mongoose.connect(DB_URL);
    console.log("DB Connected ");
  } catch (error) {
    console.log("DB Connection failed ", error);
  }
}

export default testDbConnection;
