// casino-bankroll-calculator — framework-free core.
//
// Pure expected-value maths. A slot's house edge is (100 - RTP)%. Each spin
// costs, on average, bet * edge. So a bankroll buys bankroll / (bet * edge)
// spins before it is gone, on average.
//
// This is the mathematical average, NOT a prediction of any single session.
// Real slot sessions swing hard around it because of volatility, so you can
// bust much sooner or run far longer. It assumes no bonuses or rakeback.

export function estimateBankroll({ bankroll, bet, rtp, spinsPerHour = 500 }) {
  const edge = (100 - rtp) / 100;          // house edge as a fraction
  const costPerSpin = bet * edge;          // expected loss per spin
  const spins = costPerSpin > 0 ? bankroll / costPerSpin : Infinity;
  const hours = spins / spinsPerHour;
  const costPerHour = costPerSpin * spinsPerHour;
  const totalWagered = spins * bet;        // total turnover to get there
  return { edge, costPerSpin, spins, hours, costPerHour, totalWagered };
}
