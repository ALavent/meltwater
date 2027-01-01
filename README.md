# Meltwater

A pass-and-play strategy game for 2–4 players on one device. Everyone secretly reshapes the same mountain to steer the same meltwater to their own hidden farms, without flooding them.

## Play

Open `index.html` in a browser. There is nothing to install or build. New players can tap **Learn in one minute** for a hands-on lesson.

## How to play

**Goal:** get water to your two secret farms, but never more than three drops to each.

### Set up

1. Choose 2–4 players and type in your names.
2. The game secretly gives each player two farms. You see yours only on your own turn, and another player may share one.
3. Everyone starts with four stones, which must last the whole game.

**Quick or full game:** these rules describe a full game of 15 rounds. A quick game has 9 rounds and three stones each. It starts with four drops already on the mountain, and the last one leaves the spring in round 4.

### Each round

1. **Talk.** You have 30 seconds to make deals, threaten or lie.
2. **Plan in secret.** Pass the device around. On your turn, pick one numbered tile and do one of these:
   - **Dig:** lower it by 1.
   - **Stone:** raise it by 2. This uses up one of your stones.

   Then press **Lock in and hide** and pass the device on.
3. **Reveal.** Everyone's changes appear and take effect together.
4. **Let the water run.** Every drop moves down one row, and in rounds 1–10 a new drop appears at the spring.

### How water moves

- The number on a tile is its height. A drop goes to the **lowest** of the three tiles below it: straight down, down-left or down-right.
- If tiles tie for lowest, it goes straight if it can, otherwise left.
- Each tile a drop enters wears down by 1, so later drops tend to follow the same route.
- The bottom row is different: a drop leaves silt there, raising the tile by 1.
- A drop takes five rounds to get from the spring to a farm, so plan ahead.

**Example:** the three tiles below a drop are 4, 2 and 5. It moves to the 2, which becomes 1. To turn the next drop away, you could put a stone there, making it 3.

The dashed lines show where the drops will go if nothing else changes. While you plan, they include your own move but not anyone else's.

### Scoring

The game ends after round 15, and everyone's farms are revealed.

| Drops on a farm | Points for each player who holds it |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 or more | 0, because it flooded |

Add up your two farms. The highest score wins, and 6 is the most you can get. If there's a tie, whoever has more stones left wins. If that ties too, they share the win.

### Tips

- Watch what others dig. It hints at which farms they hold.
- Save a stone or two for late in the game, when one drop can flood a farm.
- A rival's farm with three drops is one drop away from being worth nothing.

## Test

`node test.mjs` checks the rules and plays bot games to gauge balance.
