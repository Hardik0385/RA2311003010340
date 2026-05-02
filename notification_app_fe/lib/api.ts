export type Notification = {
  ID: string
  Type: 'Event' | 'Result' | 'Placement'
  Message: string
  Timestamp: string
}

export async function getNotifications(params: {
  limit?: number
  page?: number
  notification_type?: string
}): Promise<{ notifications: Notification[] }> {
  const url = new URL('/api/notifications', window.location.origin)
  const limit = Math.min(Math.max(params.limit ?? 10, 5), 10)
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('page', String(params.page ?? 1))
  if (params.notification_type) url.searchParams.set('notification_type', params.notification_type)

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export async function getAllNotifications(): Promise<Notification[]> {
  const all: Notification[] = []
  let page = 1

  while (true) {
    const data = await getNotifications({ limit: 10, page })
    const batch = data.notifications ?? []
    all.push(...batch)
    if (batch.length < 10) break
    page++
    if (page > 10) break
  }

  return all
}
