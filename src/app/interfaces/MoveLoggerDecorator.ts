import { LoggerDecorator } from "./loggerDecorator";
import { ILogger } from "./logger";

export class MoveLoggerDecorator extends LoggerDecorator {

    logMove(move: {
        piece: string;
        from: string;
        to: string;
        extra?: string;
    }) {
        const message = `[MOVE] ${move.piece} ${move.from} → ${move.to}` +
            (move.extra ? ` (${move.extra})` : "");

        super.log(message);
    }
}
