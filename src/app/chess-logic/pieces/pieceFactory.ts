// PieceFactory.ts
import { Color, FENChar } from "../models";
import { Bishop } from "./bishop";
import { Knight } from "./knight";
import { Rook } from "./rook";
import { Queen } from "./queen";
import { Piece } from "./piece";

export class PieceFactory {
    private static registry: Partial<Record<FENChar, new (color: Color) => Piece>> = {
        [FENChar.WhiteKnight]: Knight,
        [FENChar.BlackKnight]: Knight,
        [FENChar.WhiteBishop]: Bishop,
        [FENChar.BlackBishop]: Bishop,
        [FENChar.WhiteRook]: Rook,
        [FENChar.BlackRook]: Rook,
        [FENChar.WhiteQueen]: Queen,
        [FENChar.BlackQueen]: Queen,
    };

    public static create(type: FENChar, color: Color): Piece {
        const PieceClass = this.registry[type];
        if (!PieceClass) {
            throw new Error(`No piece registered for FEN char '${type}'`);
        }
        return new PieceClass(color);
    }
}
