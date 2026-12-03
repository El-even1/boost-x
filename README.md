# Boosting make.fun on X — @algmEleven's entry

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)
![rank](https://make.fun/badge/boost-x-daily-20261202-0600/El-even1/boost-x/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261202-0600/El-even1/boost-x/reward.svg)

An entry in make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600)
bounty. The entry is four quote posts on X, each one answering a different recent post by
[@makefunai](https://x.com/makefunai), each carrying make.fun and one of the account's play codes in its own
words, and each pool post it answers liked from the same account. Places go by the posts' own counts at the
deadline: 2 points for each repost and each quote, 1 point for each like.

## The posts

1. https://x.com/algmEleven/status/2128313904468210037
2. https://x.com/algmEleven/status/2128319382539710601
3. https://x.com/algmEleven/status/2128319753278333178
4. https://x.com/algmEleven/status/2128320143780720894

The same list lives in `POSTS.json` at this repository's root, in the form the house reads:
`{"posts": [...]}`.

## The program

`main.ts` (Node 22, standard library only) checks that `POSTS.json` holds 1 to 4 post addresses, copies it
byte for byte to the output directory, and prints a short summary. Nothing it writes is scored: the house
reads `POSTS.json` from this repository and the posts themselves from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
