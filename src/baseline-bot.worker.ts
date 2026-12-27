import { chooseBaselineMove } from "./game-flow";
import type { GameState } from "./engine/game-model";

interface Request { readonly id: number; readonly revision: number; readonly game: GameState }
interface Response { readonly id: number; readonly revision: number; readonly move?: ReturnType<typeof chooseBaselineMove> }

self.addEventListener("message", (event: MessageEvent<Request>) => {
  const { id, revision, game } = event.data;
  const response: Response = { id, revision, move: chooseBaselineMove(game) };
  self.postMessage(response);
});
