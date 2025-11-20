// src/app/logger/TimestampLogger.ts
import { LoggerDecorator } from "./loggerDecorator";

export class TimestampLogger extends LoggerDecorator {
  override log(message: string): void {
    super.log(`${new Date().toISOString()} ${message}`);
  }
  override warn(message: string): void {
    super.warn(`${new Date().toISOString()} ${message}`);
  }
  override error(message: string): void {
    super.error(`${new Date().toISOString()} ${message}`);
  }
  override debug(message: string): void {
    super.debug(`${new Date().toISOString()} ${message}`);
  }
}
