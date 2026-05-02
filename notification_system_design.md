# Stage 1: Priority Inbox Design

When the campus notification app gets flooded with messages, students miss out on important updates. To fix this, I added a "Priority Inbox" to surface the top `n` most urgent notifications at any given time.

### How I Calculate Priority

We have three types of notifications: Placement, Result, and Event. A Placement update is obviously more critical than a general Event. However, an old Placement update shouldn't sit at the top forever.

I used a simple scoring formula that balances the notification type's weight with how old the notification is:

```typescript
const typeWeight = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

// score = weight / (1 + hours elapsed since it was posted)
const hoursAgo = (Date.now() - new Date(item.Timestamp).getTime()) / 3600000;
const score = weight / (1 + hoursAgo);
```

By doing this, recent notifications get a very high score, but that score naturally decays over time.

### How it works under the hood

When the frontend asks for the top `n` priority items, the backend fetches a batch of notifications from the main API. It then runs them all through the scoring function above, sorts them by their score descending, and returns the top `n` results.

**Why I chose this approach:**
- **No database needed:** I didn't want to spin up a DB just to store scores when we can compute them on the fly.
- **Always fresh:** Since the score is based on `Date.now()`, the decay happens continuously. A 3-day old placement notification will naturally fall below a brand-new event notification, keeping the inbox relevant.
