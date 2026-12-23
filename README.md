# A Text from Your Empty Mug

[![make.fun](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)
[![rank](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/Chi1111111/makefun-empty-mug-1224/rank.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/leaderboard)
[![reward](https://make.fun/badge/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6/Chi1111111/makefun-empty-mug-1224/reward.svg)](https://make.fun/bounty/u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6)

The 3 PM text message an empty mug would send when its owner is fading over a spreadsheet. A routine refill request escalates, absurdly, into a threat of marital paperwork.

> hey. it's me, your mug. i'm empty, you're yawning at spreadsheets — refill me before we both start filing for divorce.

## Run

```bash
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

The program validates that the entry is a single lowercase line of at most 160 characters and that the mug asks for a refill. It writes the entry to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling back to `./output`) and prints the character count with the entry. Running it twice produces identical output.
