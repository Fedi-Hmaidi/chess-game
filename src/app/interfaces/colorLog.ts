// src/app/logger/ColorLogger.ts
import { LoggerDecorator } from "./loggerDecorator";

export class ColorLogger extends LoggerDecorator {
  override log(message: string): void {
    super.log("\x1b[36m" + message + "\x1b[0m");
  }
  override warn(message: string): void {
    super.warn("\x1b[33m" + message + "\x1b[0m");
  }
  override error(message: string): void {
    super.error("\x1b[31m" + message + "\x1b[0m");
  }
}
