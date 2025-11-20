import { ChessBoard } from "../chess-logic/chess-board";
import { Color } from "../chess-logic/models";

export abstract class GameState {
    constructor(protected chessBoard: ChessBoard) {}

    abstract check(): boolean;
}


export class InsufficientMaterialState extends GameState {
    check(): boolean {
        if (this.chessBoard.insufficientMaterial()) {
            this.chessBoard._gameOverMessage = "Draw due to insufficient material";
            return true;
        }
        return false;
    }
}


export class CheckmateOrStalemateState extends GameState {
    check(): boolean {
        if (!this.chessBoard.safeSquares.size) {
            if (this.chessBoard.checkState.isInCheck) {
                const prevPlayer = this.chessBoard.playerColor === Color.White ? "Black" : "White";
                this.chessBoard._gameOverMessage = prevPlayer + " won by checkmate";
            } else {
                this.chessBoard._gameOverMessage = "Stalemate";
            }
            return true;
        }
        return false;
    }
}


export class ThreeFoldRepetitionState extends GameState {
    check(): boolean {
        if (this.chessBoard.threeFoldRepetitionFlag) {
            this.chessBoard._gameOverMessage = "Draw due to threefold repetition";
            return true;
        }
        return false;
    }
}


export class FiftyMoveRuleState extends GameState {
    check(): boolean {
        if (this.chessBoard.fiftyMoveRuleCounter === 50) {
            this.chessBoard._gameOverMessage = "Draw due to fifty-move rule";
            return true;
        }
        return false;
    }
}
