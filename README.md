# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/linjiangyu52-coder/whitespace-squeezer-p938/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/linjiangyu52-coder/whitespace-squeezer-p938/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36).

`main.ts` reads the single file in `/input`, collapses every run of spaces
and tabs to one space, trims each line, keeps the line structure exactly,
and writes the result to `/output` with the matching name.

It does this in one in-place pass over the raw bytes of the input Buffer:
no decoding, so UTF-8 text, a BOM and Unicode spaces pass through
byte-exact. A three-state machine (line start / in content / space owed)
handles trimming, and ordinary bytes are copied in a tight inner run.
