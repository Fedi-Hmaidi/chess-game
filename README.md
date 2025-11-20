
Chess Game

♟️ Angular Chess Game — Clean Architecture & Design Patterns

A fully interactive Chess Game built with Angular (frontend) and a custom TypeScript chess engine.

This project is not just a game—it demonstrates clean architecture principles and the practical use of design patterns in a real-world application.

🚀 Features

Full chess logic: legal moves, check, checkmate, stalemate, castling, en passant, promotion

Beautiful and responsive Angular UI

Move highlighting & last move tracking

Real-time board updates using RxJS

Full logging system (decorator-based, extensible logger)

Game history tracking with undo functionality

Supports pawn promotion and special moves


🧠 Design Patterns Used

For a comprehensive guide on design patterns, check: Refactoring Guru

1️⃣ State Pattern – Game Over Evaluation System

Where used: isGameFinished() refactored with GameState, GameStateManager, and individual states like InsufficientMaterialState, CheckmateOrStalemateState, etc.

Purpose: Encapsulates the logic for different game-ending conditions. Allows adding new game states without modifying the core chessboard logic.

2️⃣ Decorator Pattern – Logging System

Where used: Chess move logging. Classes like TimestampLogger and DebugLogger decorate the base ConsoleLogger.

Purpose: Enhances logging behavior without modifying the original logger. Multiple decorators can be stacked to combine functionalities (e.g., memory logging + timestamp + debug).

3️⃣ Factory Pattern – Piece Creation

Where used: PieceFactory handles pawn promotion to create Queen, Rook, Bishop, or Knight.

Purpose: Centralizes object creation logic, avoids multiple if/switch statements, and decouples piece creation from chessboard logic.

4️⃣ Memento Pattern – Game History

Where used: updateGameHistory() stores snapshots of the board state after each move.

Purpose: Allows restoring previous game states for undo functionality or game history replay.

5️⃣ Singleton Pattern – LoggerService

Where used: LoggerService

Purpose: Ensures there is only one instance of the logger across the application. Logging is centralized and consistent.


🛠️ Project Structure Overview

chess-logic/ – Core chess engine (pieces, moves, rules, game state)

app/components/ – Angular components for UI (board, move history, controls)

logger/ – Logging system with decorators and singleton service

services/ – Angular services for state management and RxJS observables


Resources:
https://refactoring.guru/design-patterns
https://en.wikipedia.org/wiki/Forsyth%E2%80%93Edwards_Notation
https://www.attackingchess.com/what-is-stockfish-and-how-does-it-work-in-chess/