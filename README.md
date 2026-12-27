# Chess Decima

*Every game begins differently.*

Chess Decima is an original chess variant on a 10 × 10 board. Each side has the eight conventional back-rank pieces, ten pawns and two additional pieces chosen from a catalogue before play. Both players have the same starting army. After setup, play is deterministic and the objective remains checkmate.

## Product direction

- Browser-first, single-player against a local computer opponent with adjustable strength.
- Entirely static application, deployable to GitHub Pages under a repository subpath.
- No backend, accounts, human multiplayer, online ranking, database service or external AI service.
- An extensible, pure game engine shared by UI, bot and later offline simulations.
- OpenSpec is the required process for proposing, implementing, verifying, merging and archiving changes. The agent is authorized to commit, push, open and merge pull requests without routine owner checkpoints.
- Licensed under the MIT License.
- GitHub Pages project site: [thorvaldboe.github.io/ChessDecima](https://thorvaldboe.github.io/ChessDecima/).

The handoff is a **planning starter**, not an implemented game. The working name is not a cleared trademark or reserved domain; branding can be revisited separately.

## Start in Codex

1. Create or clone an empty Git repository named ChessDecima. Extract the contents of this package into its root (merge carefully if files already exist).
2. Use a supported Node.js LTS version; Node 24 is the proposed project default. Install OpenSpec if needed:

   ```sh
   node --version
   npm install -g @fission-ai/openspec@latest
   openspec --version
   ```

3. From the repo root run `openspec init --help`. Initialize for Codex using `openspec init --tools codex`; if the installed CLI offers a project-scope option, prefer `--scope project` to share generated skills through Git. Review existing OpenSpec-generated files/prompts before initialization if this is not a fresh setup. Keep the supplied config and changes.
4. Reopen Codex if necessary to discover the generated OpenSpec skills. Check `openspec list` and `openspec validate bootstrap-decima --strict`. If your CLI reports a different invocation, use its help.
5. Open the repository in Codex and paste [PROMPT.md](PROMPT.md). The agent follows the autonomous OpenSpec method in [AGENTS.md](AGENTS.md): proposal commit, implementation commit, verified pull request, merge, then archive.

Use OpenSpec's propose/explore/apply/archive skills. In Codex, invoke discovered skills directly (for example, `$openspec-propose` or `$openspec-apply` if that is the installed skill name), or ask for them in plain language. Do not assume slash commands are present. Generated skills are intentionally not bundled: install the version supported by the actual environment.

## Read in this order

| File | Purpose |
|---|---|
| AGENTS.md | Persistent agent instructions |
| docs/GAME_RULES.md | Agreed concept, proposed v0 rules, alternatives |
| docs/PIECE_CATALOG.md | Candidate special pieces and precise interpretations |
| docs/ARCHITECTURE.md | Proposed browser architecture and bot |
| docs/ROADMAP.md | Incremental OpenSpec changes and release criteria |
| openspec/config.yaml | Project-wide OpenSpec context |
| openspec/changes/bootstrap-decima/ | First draft change: proposal, design, requirements, tasks |

OpenSpec main specs are intentionally empty at handoff: nothing has been implemented. Archive completed, merged changes to populate them. The docs record product intent, not shipped behavior.

## Official OpenSpec references

- https://github.com/Fission-AI/OpenSpec
- https://github.com/Fission-AI/OpenSpec/blob/main/docs/installation.md
- https://github.com/Fission-AI/OpenSpec/blob/main/docs/supported-tools.md
- https://github.com/Fission-AI/OpenSpec/blob/main/docs/getting-started.md
