export const defaultPricing = {
  baseFee: 500,
  inviteRate: 25,
  durationRate: 100,
}

export function computeTotal({
  baseFee,
  inviteRate,
  durationRate,
  invites,
  duration,
}: {
  baseFee: number
  inviteRate: number
  durationRate: number
  invites: number
  duration: number
}) {
  const base = baseFee
  const invitesCost = inviteRate * Math.max(0, invites)
  const durationCost = durationRate * Math.max(0, duration)
  const total = base + invitesCost + durationCost
  return { base, invitesCost, durationCost, total }
}
