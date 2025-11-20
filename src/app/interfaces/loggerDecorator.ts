// src/app/logger/LoggerDecorator.ts
import { ILogger } from "./logger";

export abstract class LoggerDecorator implements ILogger {
  protected wrappee: ILogger;

  constructor(wrappee: ILogger) {
    this.wrappee = wrappee;
  }

  log(message: string): void {
    this.wrappee.log(message);
  }
  warn(message: string): void {
    if (this.wrappee.warn) this.wrappee.warn(message);
    else this.log("[WARN] " + message);
  }
  error(message: string): void {
    if (this.wrappee.error) this.wrappee.error(message);
    else this.log("[ERROR] " + message);
  }
  debug(message: string): void {
    if (this.wrappee.debug) this.wrappee.debug(message);
    else this.log("[DEBUG] " + message);
  }
}
