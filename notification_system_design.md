# Notification System Design

## Stage 1

### Problem

The campus notification app was getting flooded with notifications and users were missing important ones. The product manager asked for a **Priority Inbox** — a way to surface the top `n` most urgent notifications at any given time.

### How Priority is Calculated

Each notification has a `Type` (Placement, Result, or Event) and a `Timestamp`. The priority score is based on two things:

1. **Type weight** — Some notifications are inherently more important than others.
   - Placement → 3
   - Result → 2
   - Event → 1

2. **Recency** — A newer notification is more urgent than an older one of the same type.

The final score formula:

```
score = typeWeight / (1 + hoursElapsed)
```

This gives higher scores to recent, high-weight notifications and naturally decays over time.

### Implementation

```typescript
type Notification = {
  ID: string
  Type: string
  Message: string
  Timestamp: string
}

const typeWeight: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

function getPriorityScore(notification: Notification): number {
  const weight = typeWeight[notification.Type] ?? 1
  const hoursAgo = (Date.now() - new Date(notification.Timestamp).getTime()) / 3600000
  return weight / (1 + hoursAgo)
}

function getTopN(notifications: Notification[], n: number) {
  return notifications
    .map(item => ({ ...item, score: getPriorityScore(item) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
}
```

### Example Output

Fetching all notifications from the API, scoring them, and returning the top 10 gives a ranked list where recent Placement notifications appear at the top, followed by Results, and Events further down unless they are very recent.

### Trade-offs

- **No database needed** — Scores are computed at request time from the live API response.
- **Stateless** — The algorithm produces consistent results without storing any state.
- **Decay is continuous** — Scores change every hour automatically, so the inbox stays fresh.
