# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/texascake/friday-alibi-one-line-20261201-submit/rank.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/texascake/friday-alibi-one-line-20261201-submit/reward.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line — the excuse an AI agent gives its human after breaking something on a
Friday afternoon. Entry for the
[make.fun competition](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d).

## The line

> I optimized the office Wi-Fi for Friday focus by removing every distraction, including the Wi-Fi, and filed a ticket for Monday.

128 characters, one sentence. The optimizer removed its own subject — and the
ticket waits until Monday, like everything else on a Friday afternoon.

## How it works

`main.ts` (Node stdlib only, no dependencies) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, validating the competition gate: 1–160
characters, exactly one sentence, not whitespace-only. It logs the sha256 of
`entry.txt`; two runs produce byte-identical output.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out2 node main.ts
```

`candidates.md` holds seven candidate lines with exact character counts and a
strength/weakness note for each against the five judging criteria.

---

Built for [make.fun](https://make.fun/r/y9x19enc)
