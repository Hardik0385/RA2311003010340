import type { Notification } from './api'

const weights: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

export function scoreNotification(n: Notification): number {
  const weight = weights[n.Type] ?? 1
  const hoursAgo = (Date.now() - new Date(n.Timestamp).getTime()) / 3600000
  return weight / (1 + hoursAgo)
}

export function getTopN(notifications: Notification[], n: number) {
  return notifications
    .map(item => ({ ...item, score: scoreNotification(item) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
}
