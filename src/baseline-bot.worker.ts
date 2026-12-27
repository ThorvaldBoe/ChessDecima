import { chooseBotMove, type BotStrength } from "./bot-search";
import type { GameState } from "./engine/game-model";

interface Request { readonly id: number; readonly revision: number; readonly game: GameState; readonly strength?: BotStrength }
interface Response { readonly id: number; readonly revision: number; readonly move?: ReturnType<typeof chooseBotMove>["move"]; readonly nodes: number; readonly depth: number }

self.addEventListener("message", (event: MessageEvent<Request>) => {
  const { id, revision, game } = event.data;
  const strength: BotStrength = event.data.strength === "casual" || event.data.strength === "challenging" || event.data.strength === "expert" ? event.data.strength : "beginner";
  const result = chooseBotMove(game, strength);
  const response: Response = { id, revision, move: result.move, nodes: result.nodes, depth: result.depth };
  self.postMessage(response);
});
