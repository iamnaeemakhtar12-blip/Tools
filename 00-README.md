# Pressto — Starter Doc Set

Everything here is written to hand straight to **Google Antigravity** (or any agentic IDE) as project context. Rename "Pressto" to whatever you land on — it's a placeholder throughout.

## Files in this set

| File | Purpose |
|---|---|
| `01-PRD.md` | What you're building and why — scope, users, tools, success metrics |
| `02-TRD.md` | How it's built — architecture, stack, per-tool implementation approach |
| `03-PHASES.md` | The build order, broken into agent-sized checklists per phase |
| `04-DESIGN.md` | The visual design system — colors, type, layout, the signature interaction |
| `mockup.html` | A working, high-fidelity preview of the visual direction — open it in any browser |

## Suggested order of operations in Antigravity

1. Create a new empty project/workspace in Antigravity.
2. Open a chat with the agent and attach/paste `01-PRD.md` and `02-TRD.md` first — this gives it the "what" and "how" before it writes anything.
3. Attach `04-DESIGN.md` and point it at `mockup.html` — ask it to treat the mockup as the visual ground truth for colors, type, and spacing rather than inventing its own.
4. Paste in **Phase 0** from `03-PHASES.md` only, and ask it to propose a plan before executing. Review the plan against the phase's exit criteria.
5. Once Phase 0 is done and deployed, move to Phase 1, then 2, 3, 4 — one phase per session works better than dumping the whole roadmap at once.
6. After each phase, open the running app yourself and eyeball it against `mockup.html`. Agentic IDEs are good at getting the logic right and drifting on visual polish if unsupervised — this is the checkpoint that catches that.

## If you want to change direction

- **Different tools?** Edit the tool tables in `01-PRD.md` §5 and `02-TRD.md` §3 — the architecture is designed so a new tool is "one more Web Worker + one more page," not a rewrite.
- **Different look?** Everything visual traces back to the token tables in `04-DESIGN.md`. Change the tokens, regenerate `mockup.html` (or ask Antigravity to), and the rest of the docs still hold.
- **Want server-side processing instead of client-side?** That's a real architecture change — revisit `02-TRD.md` §1 first, since it affects hosting, cost, and the privacy pitch in the PRD.
