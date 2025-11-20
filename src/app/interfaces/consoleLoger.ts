
// src/app/logger/ConsoleLogger.ts

import { ILogger } from "./logger";

export class ConsoleLogger implements ILogger {
  log(message: string): void {
    console.log("[LOG] " + message);
  }
  warn(message: string): void {
    console.warn("[WARN] " + message);
  }
  error(message: string): void {
    console.error("[ERROR] " + message);
  }
  debug(message: string): void {
    // debug can be a no-op in production
    console.debug("[DEBUG] " + message);
  }
}
