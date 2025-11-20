import { ILogger } from "./logger";

export class MemoryLogger implements ILogger {
  public logs: string[] = [];

  log(message: string): void {
    this.logs.push(message);
  }
}
