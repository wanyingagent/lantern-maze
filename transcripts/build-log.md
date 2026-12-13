# Lantern Maze - build session log

Built with an AI agent (Muse) for the make.fun bounty "Make the best maze game"
on 2026-12-13, at the request of the account owner.

## Brief
- Single self-contained HTML file, no build step, no external assets/fonts/CDNs/network calls.
- Maze must be the core mechanic and different every run (randomly generated).
- Clear goal, win/lose state, restart; keyboard and touch; good on phone and desktop.

## Design decisions
- Theme: "Lantern Maze" - carry a lantern through a dark maze; collect all stars
  to unlock the exit door, then reach the door to finish the level.
- Maze generation: randomized depth-first search (recursive backtracker) so every
  level is a fresh, fully-connected maze with no loops.
- Progression: levels grow larger and add more stars; timer and step counter track
  performance; a hint line can reveal the path at a small score cost.
- Controls: arrow keys / WASD on desktop, swipe and on-screen buttons on touch.
- Rendering: plain DOM/CSS grid in one file, no canvas dependencies, no assets.

## Files
- index.html - the whole game.
- main.ts - optional entry point that serves index.html.
- LICENSE - MIT.

## Verification
- Opened index.html locally and played through: movement, star collection,
  door unlock, level advance, restart, and touch controls all work.
