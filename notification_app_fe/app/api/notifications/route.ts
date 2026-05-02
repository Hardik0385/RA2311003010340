import { NextRequest, NextResponse } from 'next/server'

const BASE = 'http://20.207.122.201/evaluation-service'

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

  const res = await fetch(`${BASE}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  if (res.ok) {
    const data = await res.json()
    currentToken = data.access_token
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const limit = searchParams.get('limit') ?? '10'
  const page = searchParams.get('page') ?? '1'
  const type = searchParams.get('notification_type')

  const url = new URL(`${BASE}/notifications`)
  url.searchParams.set('limit', limit)
  url.searchParams.set('page', page)
  if (type) url.searchParams.set('notification_type', type)

  let res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${currentToken}` },
  })

  if (res.status === 401) {
    await fetchToken()
    res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${currentToken}` },
    })
  }

  const data = await res.json()
  return NextResponse.json(data, { status: res.status })
}
