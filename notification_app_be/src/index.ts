import express from 'express'
import cors from 'cors'
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT || 4000
const API_BASE = 'http://20.207.122.201/evaluation-service'

let currentToken = process.env.AUTH_TOKEN

async function fetchToken() {
  const body = {
    email: process.env.USER_EMAIL,
    name: process.env.USER_NAME,
    rollNo: process.env.USER_ROLL_NO,
    accessCode: process.env.USER_ACCESS_CODE,
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET
  }

  const res = await fetch(`${API_BASE}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  if (res.ok) {
    const data = await res.json()
    currentToken = data.access_token
  }
}

app.use(cors())
app.use(express.json())

function headers() {
  return { Authorization: `Bearer ${currentToken}` }
}

const typeWeight: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

app.get('/notifications', async (req, res) => {
  const { limit = 10, page = 1, notification_type } = req.query

  try {
    const url = new URL(`${API_BASE}/notifications`)
    url.searchParams.set('limit', String(limit))
    url.searchParams.set('page', String(page))
    if (notification_type) url.searchParams.set('notification_type', String(notification_type))

    let response = await fetch(url.toString(), { headers: headers() })
    
    if (response.status === 401) {
      await fetchToken()
      response = await fetch(url.toString(), { headers: headers() })
    }

    const data = await response.json()
    res.json(data)
  } catch {
    res.status(500).json({ error: 'Failed to fetch notifications' })
  }
})

app.get('/notifications/priority', async (req, res) => {
  const n = parseInt(req.query.n as string) || 10

  try {
    let response = await fetch(`${API_BASE}/notifications?limit=100`, { headers: headers() })
    
    if (response.status === 401) {
      await fetchToken()
      response = await fetch(`${API_BASE}/notifications?limit=100`, { headers: headers() })
    }

    const data = await response.json()

    if (!data.notifications) {
      return res.json({ notifications: [] })
    }

    const scored = data.notifications.map((item: Record<string, string>) => {
      const weight = typeWeight[item.Type] ?? 1
      const hoursAgo = (Date.now() - new Date(item.Timestamp).getTime()) / 3600000
      return { ...item, score: weight / (1 + hoursAgo) }
    })

    scored.sort((a: Record<string, number>, b: Record<string, number>) => b.score - a.score)
    res.json({ notifications: scored.slice(0, n) })
  } catch {
    res.status(500).json({ error: 'Failed to compute priority' })
  }
})

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
})
