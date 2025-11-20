// src/app/logger/LoggerService.ts
import { ILogger } from "../app/interfaces/logger";
import { ConsoleLogger } from "../app/interfaces/consoleLoger";
import { MemoryLogger } from "../app/interfaces/MemoryLog";

/**
 * Singleton service that holds the active logger.
 * Use LoggerService.instance.setLogger(...) to configure decorators at app startup.
 * Use LoggerService.instance.log(...) from anywhere in code.
 */
export class LoggerService {
  private static _instance: LoggerService | null = null;
  private logger: ILogger;

  private constructor() {
    this.logger = new ConsoleLogger();
  }

  public static get instance(): LoggerService {
    if (!this._instance) this._instance = new LoggerService();
    return this._instance;
  }

    public memoryLogger!: MemoryLogger;


  public setLogger(logger: ILogger) {
    this.logger = logger;
  }

  public log(message: string) {
    this.logger.log(message);
  }

  public warn(message: string) {
    if ((this.logger as any).warn) (this.logger as any).warn(message);
    else this.log("[WARN] " + message);
  }

  public error(message: string) {
    if ((this.logger as any).error) (this.logger as any).error(message);
    else this.log("[ERROR] " + message);
  }

  public debug(message: string) {
    if ((this.logger as any).debug) (this.logger as any).debug(message);
    else this.log("[DEBUG] " + message);
  }


  public logMove(piece: string, from: string, to: string, extra: string = "") {
    if ("logMove" in this.logger) {
        (this.logger as any).logMove({ piece, from, to, extra });
    } else {
        this.logger.log(`[MOVE] ${piece} ${from} → ${to} ${extra}`);
    }
}


  getLogs(): string[] {
    return this.memoryLogger?.logs || [];
  }
}
