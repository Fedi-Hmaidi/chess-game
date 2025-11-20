// src/app/logger/DebugLogger.ts
import { LoggerDecorator } from "./loggerDecorator";

export class DebugLogger extends LoggerDecorator {
  override log(message: string): void {
    super.log(`[DEBUG] ${message}`);
  }
  override debug(message: string): void {
    super.debug(`[DEBUG] ${message}`);
  }
}
