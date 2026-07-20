# Casino Bankroll Calculator

A free, open-source, **client-side** bankroll calculator for slots. Enter your
bankroll, bet size and the slot's RTP to see, on average, how many spins your
money buys, how long that lasts, and what it costs per hour.

**Live demo:** https://mumblesandsons.github.io/casino-bankroll-calculator/
**Hosted version:** https://rtpspy.com/bankroll-calculator
**Explainer:** https://rtpspy.com/blog/how-long-will-slot-bankroll-last

## The maths

A slot's house edge is `(100 - RTP)%`. Each spin costs, on average,
`bet * edge`. So your bankroll buys about:

```
spins = bankroll / (bet * (100 - RTP) / 100)
```

From that we derive hours (spins / spins-per-hour), cost per hour, and total
turnover. It is deliberately honest: **this is the mathematical average, not a
prediction.** Real sessions swing hard around it because of volatility, so you
can bust much sooner or run far longer. It assumes no bonuses or rakeback.

## Usage

Open `index.html` (or the live demo). Or use the core directly:

```js
import { estimateBankroll } from "./calculator.js";

const r = estimateBankroll({ bankroll: 500, bet: 0.5, rtp: 96, spinsPerHour: 500 });
// r = { edge, costPerSpin, spins, hours, costPerHour, totalWagered }
```

No build step, no dependencies, no network calls.

## About

Built and maintained by [RTPspy](https://rtpspy.com), a free live slot RTP,
hit-rate and big-win tracker across 20+ online casinos. See the real RTP of any
slot before you plug it in here.

## License

MIT. See [LICENSE](LICENSE). Pull requests welcome.
