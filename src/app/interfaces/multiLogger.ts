// src/app/logger/MultiLogger.ts
import { ILogger } from './logger';

export class MultiLogger implements ILogger {
  constructor(private mainLogger: ILogger, private memoryLogger: ILogger) {}

  log(msg: string) {
    this.mainLogger.log(msg);
    this.memoryLogger.log(msg);
  }

  debug(msg: string) {
    (this.mainLogger as any).debug?.(msg);
    this.memoryLogger.log(`[DEBUG] ${msg}`);
  }

  warn(msg: string) {
    (this.mainLogger as any).warn?.(msg);
    this.memoryLogger.log(`[WARN] ${msg}`);
  }

  error(msg: string) {
    (this.mainLogger as any).error?.(msg);
    this.memoryLogger.log(`[ERROR] ${msg}`);
  }

  logMove(move: { piece: string, from: string, to: string, extra?: string }) {
    (this.mainLogger as any).logMove?.(move);
    this.memoryLogger.log(`[MOVE] ${move.piece} ${move.from} → ${move.to} ${move.extra || ''}`);
  }
}
