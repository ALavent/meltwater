# Meltwater

A pass-and-play strategy game for 2–4 players on one device. Everyone secretly reshapes the same mountain to steer the same meltwater to their own hidden farms, without flooding them.

## Play

Open `index.html` in a browser. There is nothing to install or build.

## Rules

- You hold two secret farm contracts. Another player may share one.
- Each round, everyone secretly picks one tile: dig it (height −1) or place a stone (height +2). You have four stones for the whole game.
- All changes are revealed together. Then each drop moves down one row, to the lowest of the three tiles below it. Ties go straight, then left.
- A drop wears away 1 height from each tile it enters, except on the bottom row, where it leaves silt (+1).
- A new drop leaves the spring in rounds 1–10. The game ends after round 15.
- Each drop on your farms is worth 1 point, but a fourth drop floods the farm, making it worth 0 to everyone.
- The highest score wins. Ties go to whoever has more stones left.

## Test

`node test.mjs` checks the rules and plays bot games to gauge balance.
