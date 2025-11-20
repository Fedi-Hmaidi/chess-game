import { GameState } from "../interfaces/GameStatus";

export class GameStateManager {
    private states: GameState[] = [];

    constructor(states: GameState[]) {
        this.states = states;
    }

    checkGameOver(): boolean {
        for (const state of this.states) {
            if (state.check()) return true;
        }
        return false;
    }
}
