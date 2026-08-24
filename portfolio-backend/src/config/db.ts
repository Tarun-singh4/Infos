import mongoose from "mongoose";
import { env } from "./env.js";

let connected = false;

export async function connectDB(): Promise<void> {
  
  mongoose.set("bufferCommands", false);

  try {
    await mongoose.connect(env.databaseUrl, { serverSelectionTimeoutMS: 4000 });
    connected = true;
    console.log("[db] connected");
  } catch (err) {
    connected = false;
    console.error("[db] connection failed — DB-dependent routes will return errors:", err);
  }
}

export function isDbConnected(): boolean {
  return connected;
}