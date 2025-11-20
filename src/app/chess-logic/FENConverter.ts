import { columns } from "../modules/chess-board/models";
import { Color, LastMove } from "./models";
import { King } from "./pieces/king";
import { Pawn } from "./pieces/pawn";
import { Piece } from "./pieces/piece";
import { Rook } from "./pieces/rook";

/**
 * ============================================================
 *  FENConverter
 *  -----------------
 *  ✔ Uses Singleton Pattern (one shared instance)
 *  ✔ Uses Template Method Pattern in convertBoardToFEN()
 *     → A fixed algorithm that delegates steps to helper methods
 * ============================================================
 */
export class FENConverter {

    // -------------------------------
    // Singleton Pattern Implementation
    // -------------------------------
    private static _instance: FENConverter | null = null;

    // Prevent external instantiation
    private constructor() {}

    // Access the single shared instance
    public static get instance(): FENConverter {
        if (!this._instance) {
            this._instance = new FENConverter();
        }
        return this._instance;
    }

    // Initial FEN value (static utility)
    public static readonly initalPosition: string =
        "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";


    /**
     * =========================================================================
     * Template Method Pattern
     * ------------------------
     * convertBoardToFEN() defines the FULL algorithm for generating a FEN string.
     * https://www.chess.com/terms/fen-chess look into this link for FEN format..
     * =========================================================================
     */
    public convertBoardToFEN(
        board: (Piece | null)[][],
        playerColor: Color,
        lastMove: LastMove | undefined,
        fiftyMoveRuleCounter: number,
        numberOfFullMoves: number
    ): string {

        let FEN = "";

        // STEP 1 — Piece placement
        for (let i = 7; i >= 0; i--) {
            let FENRow = "";
            let emptyCount = 0;

            for (const piece of board[i]) {
                if (!piece) {
                    emptyCount++;
                    continue;
                }

                if (emptyCount > 0) {
                    FENRow += String(emptyCount);
                    emptyCount = 0;
                }

                FENRow += piece.FENChar;
            }

            if (emptyCount > 0)
                FENRow += String(emptyCount);

            FEN += (i === 0) ? FENRow : FENRow + "/";
        }

        // STEP 2 — Player turn
        const player = playerColor === Color.White ? "w" : "b";
        FEN += " " + player;

        // STEP 3 — Castling rights
        FEN += " " + this.castlingAvailability(board);

        // STEP 4 — En passant target square
        FEN += " " + this.enPassantPosibility(lastMove, playerColor);

        // STEP 5 — Halfmove clock (fifty-move rule)
        FEN += " " + fiftyMoveRuleCounter * 2;

        // STEP 6 — Fullmove number
        FEN += " " + numberOfFullMoves;

        return FEN;
    }


    // ----------------------------------------------------
    // Helper Step: Castling Availability (Template Method)
    // ----------------------------------------------------
    private castlingAvailability(board: (Piece | null)[][]): string {
        const castlingFor = (color: Color): string => {
            let result = "";

            const row = color === Color.White ? 0 : 7;
            const king = board[row][4];

            if (king instanceof King && !king.hasMoved) {
                const kingSideRook = board[row][7];
                const queenSideRook = board[row][0];

                if (kingSideRook instanceof Rook && !kingSideRook.hasMoved)
                    result += "k";

                if (queenSideRook instanceof Rook && !queenSideRook.hasMoved)
                    result += "q";

                if (color === Color.White)
                    result = result.toUpperCase();
            }

            return result;
        };

        const combined = castlingFor(Color.White) + castlingFor(Color.Black);
        return combined !== "" ? combined : "-";
    }

    private enPassantPosibility(lastMove: LastMove | undefined, color: Color): string {
        if (!lastMove) return "-";

        const { piece, currX, prevX, prevY } = lastMove;

        if (piece instanceof Pawn && Math.abs(currX - prevX) === 2) {
            const row = color === Color.White ? 6 : 3;
            return columns[prevY] + String(row);
        }

        return "-";
    }
}
