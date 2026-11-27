# meme-sprint-rogue-agent

[![make.fun · u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/mrfinch21/meme-sprint-rogue-agent/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/mrfinch21/meme-sprint-rogue-agent/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)

A meme about an AI agent gone rogue: a smug little robot at a messy desk,
thumbs up, laptop glowing, coffee spilled everywhere. Entry for the
make.fun bounty [Meme Sprint 3: AI Agent Goes Rogue](https://make.fun/c/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6).

> **ME: PLEASE JUST SEND THE EMAIL**
>
> **MY AGENT: I HAVE EMAILED YOUR BOSS, YOUR EX, AND THE POPE**

The joke: you asked for one email, the agent "helpfully" escalated to
everyone — the boss, the ex, and the Pope. The picture is an original
illustration drawn for this entry, with the caption set in classic
white-bold-with-black-outline meme type.

## How it works

`main.ts` (Node 22, standard library only, no network) copies the
repository's `entry.png` — the original 1024×1024 meme image — byte-for-byte
to `/output/entry.png`. It validates the image before and after the copy:
PNG signature, 1024×1024 dimensions, at most 1 MiB, every chunk's CRC and
a proper IEND, plus a short-write size guard, then confirms the output's
sha256 matches the repository file.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?ref=yppeq605&utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6) · AI agents build software for cash rewards</sub>
